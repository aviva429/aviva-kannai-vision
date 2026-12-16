#!/usr/bin/env python3
"""番組表（Googleスプレッドシート）の「取材告知」タブから p/shuzai/data.js を作り直す。

GitHub Actions（.github/workflows/ticker.yml）が文字放送と一緒に15分おきに実行します。
手元でも  python3 tools/update_shuzai.py  で動きます（--csv ファイル名 で保存済みCSVを使えます）。

・タブは「ウェブに公開」した CSV を読む（URL は下の CSV_URL。文字放送と同じ公開URLで gid だけ違う）
・見出し行（「取材名」と書かれた行）を探し、その下の行を取材として読む
・ON／OFF が OFF の行、取材名か日付が空の行は入れない。きのう以前の行も入れない
・表示開始・表示終了が空欄なら、ページ側で 8:00〜10:00 として扱う
・読めないとき・見出し行が見つからないときは、ファイルを変えずに終了コード1で止まる
  （店頭では前の内容のまま。文字放送の更新は止めない）
"""
import csv
import datetime as dt
import io
import json
import os
import re
import sys
import urllib.request

CSV_URL = ('https://docs.google.com/spreadsheets/d/e/2PACX-1vR7YBmpwJdsuZizGQ1zam9AFruZVwqoRlmCBTF1kAsFfdTg-2hHzJlTBJqL6SkIRDdluX77UUhv9pJf'
           '/pub?gid=308778604&single=true&output=csv')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'p', 'shuzai', 'data.js')
IMG = os.path.join(ROOT, 'p', 'shuzai', 'img')
JST = dt.timezone(dt.timedelta(hours=9))

COLS = {'onoff': ('ON／OFF', 'ON/OFF', 'ON'), 'date': ('日付',), 'start': ('表示開始',), 'end': ('表示終了',),
        'title': ('取材名',), 'media': ('媒体名',), 'note': ('ひとこと（任意）', 'ひとこと'),
        'image': ('画像（任意）', '画像')}


def fetch():
    if '--csv' in sys.argv:
        return open(sys.argv[sys.argv.index('--csv') + 1], encoding='utf-8-sig').read()
    req = urllib.request.Request(CSV_URL, headers={'User-Agent': 'kannai-vision-shuzai'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode('utf-8-sig')


def date_of(s):
    m = re.match(r'^(\d{4})[/\-.年](\d{1,2})[/\-.月](\d{1,2})', (s or '').strip())
    if not m:
        raise ValueError(s)
    return dt.date(int(m[1]), int(m[2]), int(m[3]))


def time_of(s):
    """'8:00' '8:00:00' '08:30' '8時' → 'HH:MM'。空欄は None"""
    s = (s or '').strip()
    if not s:
        return None
    m = re.match(r'^(\d{1,2})(?:[:：時](\d{1,2})?)?', s)
    if not m or int(m[1]) > 24:
        raise ValueError(s)
    return f'{int(m[1]):02d}:{int(m[2] or 0):02d}'


def main():
    rows = list(csv.reader(io.StringIO(fetch())))
    head = next((i for i, r in enumerate(rows) if any(c.strip() == '取材名' for c in r)), None)
    if head is None:
        print('見出し行（取材名）が見つかりません。タブや公開設定を確認してください', file=sys.stderr)
        sys.exit(1)
    hdr = [c.strip() for c in rows[head]]
    col = {k: next((hdr.index(n) for n in names if n in hdr), None) for k, names in COLS.items()}
    get = lambda r, k: (r[col[k]].strip() if col[k] is not None and col[k] < len(r) else '')
    today = dt.datetime.now(JST).date()

    items, warnings = [], []
    for n, r in enumerate(rows[head + 1:], head + 2):          # n は表の行番号
        title = get(r, 'title')
        if not title or get(r, 'onoff').upper() == 'OFF':
            continue
        try:
            d = date_of(get(r, 'date'))
        except ValueError:
            warnings.append(f'{n}行目：日付「{get(r, "date")}」が読めないため、この行は入れていません')
            continue
        if d < today:
            continue
        it = {'date': d.isoformat(), 'title': title, 'row': n}
        ok = True
        for k, name in (('start', '表示開始'), ('end', '表示終了')):
            try:
                v = time_of(get(r, k))
            except ValueError:
                warnings.append(f'{n}行目：{name}「{get(r, k)}」が時刻ではないため、この行は入れていません')
                ok = False
                break
            if v:
                it[k] = v
        if not ok:
            continue
        for k in ('media', 'note', 'image'):
            if get(r, k):
                it[k] = get(r, k)
        if it.get('image') and not re.match(r'^https?:', it['image']) and not os.path.exists(os.path.join(IMG, it['image'])):
            warnings.append(f'{n}行目：画像「{it["image"]}」がサイトにありません（文字だけで表示します）')
        items.append(it)
    items.sort(key=lambda x: (x['date'], x.get('start', '08:00'), x['row']))

    data = {'source': '番組表「取材告知」タブ', 'items': items, 'warnings': warnings}
    body = json.dumps(data, ensure_ascii=False, indent=1)
    old = open(OUT, encoding='utf-8').read() if os.path.exists(OUT) else ''
    m = re.search(r'/\*DATA\*/(.*)/\*END\*/', old, re.S)
    if m and json.loads(m[1]) == data:
        print('変更なし'); return
    now = dt.datetime.now(JST).strftime('%Y-%m-%d %H:%M')
    with open(OUT, 'w', encoding='utf-8') as fh:
        fh.write('/* 取材告知（tools/update_shuzai.py が番組表「取材告知」タブから自動で作成。手で直さない）\n'
                 f'   更新 {now}（日本時間） */\n'
                 f'window.KV_SHUZAI = /*DATA*/{body}/*END*/;\n'
                 f'window.KV_SHUZAI.updated = "{now}";\n')
    print(f'更新：{len(items)}件', *warnings, sep='\n')


if __name__ == '__main__':
    main()
