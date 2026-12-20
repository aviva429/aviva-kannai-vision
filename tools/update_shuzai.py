#!/usr/bin/env python3
"""番組表（Googleスプレッドシート）の「取材告知」タブから p/shuzai/data.js を作り直す。

GitHub Actions（.github/workflows/ticker.yml）が文字放送と一緒に15分おきに実行します。
手元でも  python3 tools/update_shuzai.py  で動きます（--csv ファイル名 で保存済みCSVを使えます）。

・タブは「ウェブに公開」した CSV を読む（URL は下の CSV_URL。文字放送と同じ公開URLで gid だけ違う）
・見出し行（「タイトル」と書かれた行）を探し、その下の行を取材として読む
・アビわん：「出さない」ならその件では出さない。セリフ：空欄ならラベルで自動（取材＝本日開催だワン！ など）
・ON／OFF が OFF の行、タイトルか日付が空の行は入れない。ラベルが空欄なら「取材」。きのう以前の行も入れない
・表示する時間帯は SPG のスケジュールで決める（ページはその日の取材を一日中出す）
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

COLS = {'onoff': ('ON／OFF', 'ON/OFF', 'ON'), 'date': ('日付',),
        'label': ('ラベル（空欄は取材）', 'ラベル'),
        'title': ('タイトル', '取材名'), 'media': ('サブ（表示しません・メモ用）', 'サブ（媒体名など）', 'サブ', '媒体名'), 'note': ('ひとこと（任意）', 'ひとこと'),
        'abi': ('アビわん（空欄は出す）', 'アビわん'), 'say': ('セリフ（空欄はラベルで自動）', 'セリフ'),
        'image': ('画像（複数可・「、」か改行で区切る。「×2」でその画像だけ2倍の時間）', '画像（複数可・「、」か改行で区切る）', '画像（任意）', '画像')}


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


def main():
    rows = list(csv.reader(io.StringIO(fetch())))
    head = next((i for i, r in enumerate(rows) if any(c.strip() in ('タイトル', '取材名') for c in r)), None)
    if head is None:
        print('見出し行（タイトル）が見つかりません。タブや公開設定を確認してください', file=sys.stderr)
        sys.exit(1)
    hdr = [c.strip() for c in rows[head]]
    col = {k: next((hdr.index(n) for n in names if n in hdr), None) for k, names in COLS.items()}
    for k, names in COLS.items():   # 見出しの（）内を書き換えても読めるように、頭の言葉でも探す
        if col[k] is None:
            col[k] = next((i for i, h in enumerate(hdr) if any(h.startswith(n.split('（')[0]) for n in names) and n.split('（')[0]), None)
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
        for k in ('label', 'media', 'note', 'say'):
            if get(r, k):
                it[k] = get(r, k)
        if get(r, 'abi') in ('出さない', 'なし', 'OFF', 'off', '×'):   # アビわんを出さない日
            it['abi'] = False
        # 画像は「、」「,」改行などで区切って複数入れられる（8秒ごとに順番に切り替え）
        # 「ファイル名×2」「ファイル名*2」でその画像だけ2倍の時間表示
        imgs, weights = [], []
        for f in [f for f in re.split(r'[,、，\s]+', get(r, 'image')) if f]:
            m = re.match(r'^(.+?)[×xX*＊](\d+(?:\.\d+)?)$', f)
            imgs.append(m[1] if m else f)
            weights.append(float(m[2]) if m else 1)
        for f in imgs:
            if not re.match(r'^https?:', f) and not os.path.exists(os.path.join(IMG, f)):
                warnings.append(f'{n}行目：画像「{f}」がサイトにありません（その画像は出しません）')
        if imgs:
            it['image'] = imgs[0]
            if len(imgs) > 1:
                it['images'] = imgs
                if any(w != 1 for w in weights):
                    it['weights'] = [int(w) if w == int(w) else w for w in weights]
        items.append(it)
    items.sort(key=lambda x: (x['date'], x['row']))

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
