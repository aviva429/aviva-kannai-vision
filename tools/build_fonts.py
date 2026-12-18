#!/usr/bin/env python3
"""関内ビジョン用の軽量フォントを作る。

ページ（html / js）で実際に使っている文字＋かな・英数字・記号だけを
Noto Sans JP から抜き出して、fonts/kv/ に woff2 で書き出す。
元の Noto Sans JP（fonts/*.woff）は、まれに足りない文字が出たときの予備として残す。

使い方：リポジトリの一番上で  python3 tools/build_fonts.py
必要なもの：pip install fonttools brotli
"""
import glob, hashlib, json, os, sys
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

SRC = {500: 'fonts/NotoSansJP-500.woff', 700: 'fonts/NotoSansJP-700.woff', 900: 'fonts/NotoSansJP-900.woff'}
OUT = 'fonts/kv'

# いつも入れておく文字（データが変わっても困らないように）
BASE = set()
for a, b in [(0x20, 0x7E), (0xA0, 0xFF), (0x2010, 0x206F), (0x2160, 0x217F), (0x2190, 0x21FF),
             (0x2460, 0x24FF), (0x25A0, 0x25FF), (0x2600, 0x266F), (0x3000, 0x30FF), (0x3200, 0x33FF),
             (0xFF01, 0xFF9F), (0xFFE0, 0xFFE6)]:
    BASE.update(range(a, b + 1))

files = [f for pat in ('*.html', '*.js', '*.css', 'p/*/*.html', 'p/*/*.js', 'floor/*.html', 'test/*.html')
         for f in glob.glob(pat)]
used = set()
for f in files:
    with open(f, encoding='utf-8', errors='ignore') as fh:
        used.update(ord(c) for c in fh.read() if ord(c) >= 0x20)

os.makedirs(OUT, exist_ok=True)
cmap = TTFont(SRC[900]).getBestCmap()
codes = sorted(c for c in (BASE | used) if c in cmap)
key = hashlib.sha1(json.dumps(codes).encode()).hexdigest()[:10]

stamp = os.path.join(OUT, 'stamp.txt')
if os.path.exists(stamp) and open(stamp).read().strip() == key and '--force' not in sys.argv:
    print('変更なし（文字の追加なし）'); sys.exit(0)

for w, src in SRC.items():
    opts = subset.Options()
    opts.flavor = 'woff2'
    opts.layout_features = ['*']
    opts.hinting = False
    opts.desubroutinize = True
    opts.name_IDs = ['*']
    opts.notdef_outline = True
    font = subset.load_font(src, opts)
    sub = subset.Subsetter(opts)
    sub.populate(unicodes=codes)
    sub.subset(font)
    for flavor in ('woff2', 'woff'):   # woff は woff2 を読めない古い機器用
        opts.flavor = flavor
        dst = os.path.join(OUT, f'kv-noto-{w}.{flavor}')
        subset.save_font(font, dst, opts)
        print(dst, os.path.getsize(dst) // 1024, 'KB')

# 見出し（タイトル・日付）用：M PLUS 1 Black から同じ文字を抜き出す（2026-12-18）
TSRC = 'fonts/MPLUS1-900.ttf'
tcmap = TTFont(TSRC).getBestCmap()
opts = subset.Options()
opts.layout_features = ['*']
opts.hinting = False
opts.desubroutinize = True
opts.name_IDs = ['*']
opts.notdef_outline = True
font = subset.load_font(TSRC, opts)
sub = subset.Subsetter(opts)
sub.populate(unicodes=[c for c in codes if c in tcmap])
sub.subset(font)
for flavor in ('woff2', 'woff'):
    opts.flavor = flavor
    dst = os.path.join(OUT, f'kv-title-900.{flavor}')
    subset.save_font(font, dst, opts)
    print(dst, os.path.getsize(dst) // 1024, 'KB')

with open(stamp, 'w') as fh:
    fh.write(key + '\n')
print('文字数', len(codes), '／ キー', key)
