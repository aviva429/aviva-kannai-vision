#!/usr/bin/env python3
"""分割レイアウト（上帯・文字放送）用の軽量フォントを作る。

split/ の html・js（config.js のお知らせ文を含む）で使っている文字＋かな・英数字・記号だけを
リポジトリの fonts/NotoSansJP-*.woff から抜き出して、split/fonts/ に書き出す。
GitHub で config.js を保存すると、自動（.github/workflows/build-fonts.yml）で実行される。
手元で実行するときは、リポジトリの一番上で  python3 split/build_fonts.py
必要なもの：pip install fonttools brotli
"""
import glob, hashlib, json, os, sys
from fontTools import subset

HERE = os.path.dirname(os.path.abspath(__file__))
os.chdir(HERE)
SRC = {700: '../fonts/NotoSansJP-700.woff', 900: '../fonts/NotoSansJP-900.woff'}

BASE = set()
for a, b in [(0x20, 0x7E), (0xA0, 0xFF), (0x2010, 0x206F), (0x2160, 0x217F), (0x2190, 0x21FF),
             (0x2460, 0x24FF), (0x25A0, 0x25FF), (0x2600, 0x266F), (0x3000, 0x30FF), (0x3200, 0x33FF),
             (0xFF01, 0xFF9F), (0xFFE0, 0xFFE6)]:
    BASE.update(range(a, b + 1))
used = set()
for f in glob.glob('*.html') + glob.glob('*.js'):
    used.update(ord(c) for c in open(f, encoding='utf-8').read() if ord(c) >= 0x20)

codes = sorted(BASE | used)
key = hashlib.sha1(json.dumps(codes).encode()).hexdigest()[:10]
stamp = 'fonts/stamp.txt'
if os.path.exists(stamp) and open(stamp).read().strip() == key and '--force' not in sys.argv:
    print('変更なし（文字の追加なし）'); sys.exit(0)

for w, src in SRC.items():
    opts = subset.Options()
    opts.layout_features = ['*']; opts.hinting = False; opts.desubroutinize = True; opts.notdef_outline = True
    font = subset.load_font(src, opts)
    s = subset.Subsetter(opts); s.populate(unicodes=codes); s.subset(font)
    for flavor in ('woff2', 'woff'):
        opts.flavor = flavor
        dst = f'fonts/kvs-noto-{w}.{flavor}'
        subset.save_font(font, dst, opts)
        print(dst, os.path.getsize(dst) // 1024, 'KB')

with open(stamp, 'w') as fh:
    fh.write(key + '\n')
print('文字数', len(codes), '／ キー', key)
