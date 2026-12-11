#!/usr/bin/env python3
"""番組表（Googleスプレッドシート）の「文字放送」タブから split/ticker-data.js を作り直す。

GitHub Actions（.github/workflows/ticker.yml）が15分おきに自動で実行します。
手元でも  python3 tools/update_ticker.py  で動きます（--csv ファイル名 で保存済みCSVを使えます）。

・タブは「ウェブに公開」した CSV を読む（URL は下の CSV_URL）
・見出し行（「本文」と書かれた行）を探し、その下の行をお知らせとして読む
・ON／OFF が OFF の行、本文が空の行は入れない。掲載期間はそのまま書き出し、
  いつ表示するかは ticker.html が日本時間の日付で判断する（日付が変わる瞬間に切り替わる）
・読めないとき・見出し行が見つからないときは、ファイルを変えずに終了コード1で止まる
  （店頭では前の内容が流れ続ける）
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
           '/pub?gid=656384346&single=true&output=csv')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'split', 'ticker-data.js')
JST = dt.timezone(dt.timedelta(hours=9))
MAX_CHARS = 24          # 1行の目安（全角換算）。超えたら警告（表示は自動で縮小）

COLS = {'onoff': ('ON／OFF', 'ON/OFF', 'ON'), 'start': ('掲載開始',), 'end': ('掲載終了',),
        'heading': ('見出し',), 'text': ('本文',), 'seconds': ('秒数',), 'kind': ('固定／期間', '固定/期間')}


def fetch():
    if '--csv' in sys.argv:
        return open(sys.argv[sys.argv.index('--csv') + 1], encoding='utf-8-sig').read()
    req = urllib.request.Request(CSV_URL, headers={'User-Agent': 'kannai-vision-ticker'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode('utf-8-sig')


def width(s):
    """全角を1、半角を0.5として数える"""
    return sum(1 if ord(c) > 0xFF else 0.5 for c in s)


def date_of(s):
    s = (s or '').strip()
    if not s:
        return None
    m = re.match(r'^(\d{4})[/\-.年](\d{1,2})[/\-.月](\d{1,2})', s)
    if not m:
        raise ValueError(s)
    return dt.date(int(m[1]), int(m[2]), int(m[3])).isoformat()


def main():
    rows = list(csv.reader(io.StringIO(fetch())))
    head = next((i for i, r in enumerate(rows) if any(c.strip() == '本文' for c in r)), None)
    if head is None:
        print('見出し行（本文）が見つかりません。タブや公開設定を確認してください', file=sys.stderr)
        sys.exit(1)
    hdr = [c.strip() for c in rows[head]]
    col = {k: next((hdr.index(n) for n in names if n in hdr), None) for k, names in COLS.items()}
    get = lambda r, k: (r[col[k]].strip() if col[k] is not None and col[k] < len(r) else '')

    items, warnings = [], []
    for n, r in enumerate(rows[head + 1:], head + 2):          # n は表の行番号
        text = get(r, 'text')
        if not text:
            continue
        if get(r, 'onoff').upper() == 'OFF':
            continue
        it = {'text': text, 'row': n}
        if get(r, 'heading'):
            it['heading'] = get(r, 'heading')
        sec = get(r, 'seconds')
        if sec:
            try:
                it['seconds'] = max(3, min(60, float(sec)))
            except ValueError:
                warnings.append(f'{n}行目：秒数「{sec}」が数字ではないため、標準の秒数で表示')
        for k in ('start', 'end'):
            try:
                v = date_of(get(r, k))
            except ValueError:
                warnings.append(f'{n}行目：{"掲載開始" if k == "start" else "掲載終了"}「{get(r, k)}」が日付ではないため、この行は入れていません')
                it = None
                break
            if v:
                it[k] = v
        if it is None:
            continue
        if width(text) > MAX_CHARS:
            warnings.append(f'{n}行目：本文が長め（約{width(text):.0f}文字）。1行に収まらない場合は文字が小さくなります')
        items.append(it)

    data = {'source': '番組表「文字放送」タブ', 'items': items, 'warnings': warnings}
    body = json.dumps(data, ensure_ascii=False, indent=1)
    old = open(OUT, encoding='utf-8').read() if os.path.exists(OUT) else ''
    m = re.search(r'/\*DATA\*/(.*)/\*END\*/', old, re.S)
    if m and json.loads(m[1]) == data:
        print('変更なし'); return
    now = dt.datetime.now(JST).strftime('%Y-%m-%d %H:%M')
    with open(OUT, 'w', encoding='utf-8') as fh:
        fh.write('/* 文字放送のお知らせ（tools/update_ticker.py が番組表から自動で作成。手で直さない）\n'
                 f'   更新 {now}（日本時間） */\n'
                 f'window.KV_TICKER_DATA = /*DATA*/{body}/*END*/;\n'
                 f'window.KV_TICKER_DATA.updated = "{now}";\n')
    print(f'更新：{len(items)}件', *warnings, sep='\n')


if __name__ == '__main__':
    main()
