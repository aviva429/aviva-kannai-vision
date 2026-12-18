#!/usr/bin/env python3
"""気象庁（横浜地方気象台）の予報JSONから p/weather/data.js を作り直す。

GitHub Actions（.github/workflows/weather.yml）が 5時・17時の発表後に自動で実行します。
手元でも  python3 tools/update_weather.py  で動きます（--json ファイル名 で保存済みJSONを使えます）。

・短期予報：東部（140010）の天気・天気コード・風・6時間ごとの降水確率、気温は地点「横浜」
・週間予報：神奈川県の天気コード・降水確率、「横浜」の最高・最低気温
・数値は発表どおり。無い値は null。読めないときはファイルを変えずに終了コード1で止まる。
・同じ発表をもう一度読んだときは何もしない（Claude が書いた「ひとこと」を上書きしない）。
・2026-12-18〜 夜（17時発表）も「きょう・あした」を出すため、days は常に発表日（今日）から始める。
  17時発表には今日の最高気温が無いので、いまのファイル（朝の発表）にある今日の最高・最低気温を引き継ぐ。
"""
import datetime as dt
import json
import os
import re
import sys
import urllib.request

URL = 'https://www.jma.go.jp/bosai/forecast/data/forecast/140000.json'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'p', 'weather', 'data.js')
JST = dt.timezone(dt.timedelta(hours=9))
AREA_CODE = '140010'      # 東部
TEMP_CODE = '46106'       # 横浜
WEEK_AREA = '140000'      # 神奈川県
WD = '月火水木金土日'

# 気象庁の天気コード → 天気文（週間予報の日に使う）
TELOP = {
    100: '晴れ', 101: '晴れ 時々 くもり', 102: '晴れ 一時 雨', 103: '晴れ 時々 雨', 104: '晴れ 一時 雪',
    105: '晴れ 時々 雪', 106: '晴れ 一時 雨か雪', 107: '晴れ 時々 雨か雪', 108: '晴れ 一時 雨か雷雨',
    110: '晴れ のち 時々 くもり', 111: '晴れ のち くもり', 112: '晴れ のち 一時 雨', 113: '晴れ のち 時々 雨',
    114: '晴れ のち 雨', 115: '晴れ のち 一時 雪', 116: '晴れ のち 時々 雪', 117: '晴れ のち 雪',
    118: '晴れ のち 雨か雪', 119: '晴れ のち 雨か雷雨', 120: '晴れ 朝夕 一時 雨', 121: '晴れ 朝の内 一時 雨',
    122: '晴れ 夕方 一時 雨', 123: '晴れ 山沿い 雷雨', 124: '晴れ 山沿い 雪', 125: '晴れ 午後は雷雨',
    126: '晴れ 昼頃から雨', 127: '晴れ 夕方から雨', 128: '晴れ 夜は雨', 130: '朝の内霧 のち 晴れ',
    131: '晴れ 明け方 霧', 132: '晴れ 朝夕 くもり', 140: '晴れ 時々 雨（雷を伴う）', 160: '晴れ 一時 雪か雨',
    170: '晴れ 時々 雪か雨', 181: '晴れ のち 雪か雨',
    200: 'くもり', 201: 'くもり 時々 晴れ', 202: 'くもり 一時 雨', 203: 'くもり 時々 雨', 204: 'くもり 一時 雪',
    205: 'くもり 時々 雪', 206: 'くもり 一時 雨か雪', 207: 'くもり 時々 雨か雪', 208: 'くもり 一時 雨か雷雨',
    209: '霧', 210: 'くもり のち 時々 晴れ', 211: 'くもり のち 晴れ', 212: 'くもり のち 一時 雨',
    213: 'くもり のち 時々 雨', 214: 'くもり のち 雨', 215: 'くもり のち 一時 雪', 216: 'くもり のち 時々 雪',
    217: 'くもり のち 雪', 218: 'くもり のち 雨か雪', 219: 'くもり のち 雨か雷雨', 220: 'くもり 朝夕 一時 雨',
    221: 'くもり 朝の内 一時 雨', 222: 'くもり 夕方 一時 雨', 223: 'くもり 日中 時々 晴れ',
    224: 'くもり 昼頃から雨', 225: 'くもり 夕方から雨', 226: 'くもり 夜は雨', 228: 'くもり 昼頃から雪',
    229: 'くもり 夕方から雪', 230: 'くもり 夜は雪', 231: 'くもり 海上海岸は霧か霧雨',
    240: 'くもり 時々 雨（雷を伴う）', 250: 'くもり 時々 雪（雷を伴う）', 260: 'くもり 一時 雪か雨',
    270: 'くもり 時々 雪か雨', 281: 'くもり のち 雪か雨',
    300: '雨', 301: '雨 時々 晴れ', 302: '雨 時々 止む', 303: '雨 時々 雪', 304: '雨か雪', 306: '大雨',
    308: '雨（暴風を伴う）', 309: '雨 一時 雪', 311: '雨 のち 晴れ', 313: '雨 のち くもり', 314: '雨 のち 時々 雪',
    315: '雨 のち 雪', 316: '雨か雪 のち 晴れ', 317: '雨か雪 のち くもり', 320: '朝の内雨 のち 晴れ',
    321: '朝の内雨 のち くもり', 322: '雨 朝晩 一時 雪', 323: '雨 昼頃から晴れ', 324: '雨 夕方から晴れ',
    325: '雨 夜は晴れ', 326: '雨 夕方から雪', 327: '雨 夜は雪', 328: '雨 一時 強く降る', 329: '雨 一時 みぞれ',
    340: '雪か雨', 350: '雨（雷を伴う）', 361: '雪か雨 のち 晴れ', 371: '雪か雨 のち くもり',
    400: '雪', 401: '雪 時々 晴れ', 402: '雪 時々 止む', 403: '雪 時々 雨', 405: '大雪', 406: '風雪強い',
    407: '暴風雪', 409: '雪 一時 雨', 411: '雪 のち 晴れ', 413: '雪 のち くもり', 414: '雪 のち 雨',
    420: '朝の内雪 のち 晴れ', 421: '朝の内雪 のち くもり', 422: '雪 昼頃から雨', 423: '雪 夕方から雨',
    425: '雪 一時 強く降る', 426: '雪 のち みぞれ', 427: '雪 一時 みぞれ', 450: '雪（雷を伴う）',
}
BASE_NAME = {'1': '晴れ', '2': 'くもり', '3': '雨', '4': '雪'}
ICON = {'1': 'sun', '2': 'cloud', '3': 'rain', '4': 'snow'}
WORDS = [('晴', 'sun'), ('くもり', 'cloud'), ('曇', 'cloud'), ('雨', 'rain'), ('雪', 'snow'), ('みぞれ', 'snow')]
JOINERS = {'時々', '一時', '後', 'のち', '所により'}


def num(v):
    try:
        return int(str(v).strip())
    except (TypeError, ValueError):
        return None


def tdate(s):
    return dt.datetime.fromisoformat(s)


def tidy_weather(s):
    """気象庁の「くもり　昼過ぎ　から　雨」を「くもり 昼過ぎから雨」の形に整える。"""
    toks = [t for t in re.split(r'[\s　]+', s or '') if t]
    if not toks:
        return ''
    out, buf = [toks[0]], ''
    for t in toks[1:]:
        if t in JOINERS:
            if buf:
                out.append(buf); buf = ''
            out.append(t)
        else:
            buf += t
    if buf:
        out.append(buf)
    return ' '.join(out)


def tidy_wind(s):
    """陸上の部分だけを残す（「北の風　海上　では…」→「北の風」）。"""
    s = re.split(r'[\s　]*海上', s or '')[0]
    return ' '.join(t for t in re.split(r'[\s　]+', s) if t)


def sub_of(text, icon):
    """主な天気のあとに出てくる別の天気（時々・一時・のち など）を sub にする。"""
    best = None
    for w, k in WORDS:
        if k == icon:
            continue
        i = text.find(w)
        if i >= 0 and (best is None or i < best[0]):
            best = (i, k)
    return best[1] if best else ''


def telop(code):
    c = num(code)
    if c is None:
        return ''
    return TELOP.get(c) or BASE_NAME.get(str(c)[0], '')


def find_area(series, code):
    for a in series['areas']:
        if a['area']['code'] == code:
            return a
    raise KeyError(code)


def old_days():
    """いまの data.js の days（日付 → {high, low}）。17時発表で今日の気温を引き継ぐのに使う。"""
    try:
        txt = open(OUT, encoding='utf-8').read()
    except OSError:
        return {}
    out = {}
    for m in re.finditer(r'date: "(\d{4}-\d{2}-\d{2})".*?high: (null|-?\d+), low: (null|-?\d+)', txt):
        out[m.group(1)] = {'high': num(m.group(2)), 'low': num(m.group(3))}
    return out


def build(data):
    short, week = data[0], data[1]
    rep = tdate(short['reportDatetime'])
    week_rep = week['reportDatetime']
    start = rep.date()          # 2026-12-18〜 17時発表でも今日から（夜も「きょう・あした」を表示）

    # 短期予報：天気・風
    ts0 = short['timeSeries'][0]
    a0 = find_area(ts0, AREA_CODE)
    sw = {}
    for i, t in enumerate(ts0['timeDefines']):
        sw[tdate(t).date()] = dict(weather=tidy_weather(a0['weathers'][i]), code=a0['weatherCodes'][i],
                                   wind=tidy_wind(a0['winds'][i]) if a0.get('winds') else '')
    # 降水確率（6時間ごと）
    ts1 = short['timeSeries'][1]
    a1 = find_area(ts1, AREA_CODE)
    pops = {}
    for t, v in zip(ts1['timeDefines'], a1['pops']):
        d = tdate(t)
        pops.setdefault(d.date(), [None] * 4)[d.hour // 6] = num(v)
    # 気温（横浜）：発表日の値はすべて最高気温、翌日以降は 0時＝最低・9時＝最高
    ts2 = short['timeSeries'][2]
    a2 = find_area(ts2, TEMP_CODE)
    temps = {}
    for t, v in zip(ts2['timeDefines'], a2['temps']):
        d = tdate(t)
        e = temps.setdefault(d.date(), {'high': None, 'low': None})
        if d.date() == rep.date() or d.hour == 9:
            e['high'] = num(v)
        elif d.hour == 0:
            e['low'] = num(v)

    # 週間予報
    w0, w1 = week['timeSeries'][0], week['timeSeries'][1]
    wa = find_area(w0, WEEK_AREA)
    wt = find_area(w1, TEMP_CODE)
    wk = {}
    for i, t in enumerate(w0['timeDefines']):
        wk[tdate(t).date()] = dict(code=wa['weatherCodes'][i], pop=num(wa['pops'][i]))
    for i, t in enumerate(w1['timeDefines']):
        e = wk.setdefault(tdate(t).date(), {})
        e['high'] = num(wt['tempsMax'][i]); e['low'] = num(wt['tempsMin'][i])

    days = []
    for n in range(8):                  # 今日＋7日（夜は今日が残るので1日多めに）
        d = start + dt.timedelta(days=n)
        if n < 3 and d in sw and d in pops:          # 短期予報の日
            s, w, tp = sw[d], wk.get(d, {}), temps.get(d, {})
            c = str(s['code'])
            icon = ICON.get(c[0], 'cloud')
            high = tp.get('high') if tp.get('high') is not None else w.get('high')
            low = tp.get('low') if tp.get('low') is not None else w.get('low')
            if d == rep.date():
                low = tp.get('low')                   # 発表日の最低気温は出ないので null のまま
                prev = old_days().get(d.isoformat(), {})
                if high is None:
                    high = prev.get('high')           # 17時発表：朝の発表の今日の最高気温を引き継ぐ
                if low is None:
                    low = prev.get('low')
            days.append(dict(date=d.isoformat(), weather=s['weather'], icon=icon, sub=sub_of(s['weather'], icon),
                             high=high, low=low, pop=pops[d], wind=s['wind']))
        elif d in wk and wk[d].get('code'):           # 週間予報の日
            w = wk[d]
            c = str(w['code'])
            text = telop(c)
            icon = ICON.get(c[0], 'cloud')
            days.append(dict(date=d.isoformat(), weather=text, icon=icon, sub=sub_of(text, icon),
                             high=w.get('high'), low=w.get('low'), pop=w.get('pop')))
    if len(days) < 2:
        raise ValueError('予報の日数が足りません')
    return rep, week_rep, days


def make_comment(days, rep):
    # 17時発表（夜）は、あしたの天気を中心にひとことを書く
    k = 1 if rep.hour >= 17 and len(days) > 1 and days[0]['date'] == rep.date().isoformat() else 0
    first = days[k]
    lab = 'きょう' if first['date'] == rep.date().isoformat() else 'あした'
    parts = []
    text = ' '.join(d['weather'] for d in days[k:k + 2])
    p = first['pop'] if isinstance(first['pop'], list) else [first['pop']]
    pv = [v for v in p if v is not None]
    mx = max(pv) if pv else 0
    if re.search(r'大雨|激しく|暴風|大雪|雷', text):
        parts.append(f'{lab}は雨や風が強まる時間があります。足元に気をつけてお越しください。')
    elif first['icon'] == 'snow' or first['sub'] == 'snow':
        parts.append(f'{lab}は雪の予報です。暖かくして、足元に気をつけてお越しください。')
    elif mx >= 50:
        when = ''
        if isinstance(first['pop'], list):
            idx = next(i for i, v in enumerate(first['pop']) if v is not None and v >= 50)
            when = ['明け方から', '朝から', '昼過ぎから', '夜は'][idx]
        parts.append(f'{lab}は{when}雨の予報です。傘をお持ちください。')
    elif mx >= 30:
        parts.append(f'{lab}は雨の可能性があります。折りたたみ傘があると安心です。')
    elif first['icon'] == 'sun':
        parts.append(f'{lab}は晴れて過ごしやすい一日になりそうです。')
    else:
        parts.append(f'{lab}は雨の心配は少なそうです。')
    if first.get('high') is not None and first['high'] <= 8:
        parts.append('寒くなるので暖かい服装でどうぞ。')
    # 週末の見通し（2日目以降の土日）
    we = [d for d in days[k + 1:] if dt.date.fromisoformat(d['date']).weekday() >= 5]
    if we:
        def pmax(d):
            return max([v for v in d['pop'] if v is not None] or [0]) if isinstance(d['pop'], list) else (d['pop'] or 0)
        if any(pmax(d) >= 50 for d in we):
            parts.append('週末は雨の予報です。')
        elif all(d['icon'] == 'sun' for d in we):
            parts.append('週末は晴れてお出かけ日和の見込みです。')
        else:
            parts.append('週末は雨の心配が少なめです。')
    return ''.join(parts)


def js(v):
    return json.dumps(v, ensure_ascii=False)


def render(rep, week_rep, days, comment, now):
    lines = []
    for d in days:
        f = [f'date: {js(d["date"])}', f'weather: {js(d["weather"])}', f'icon: {js(d["icon"])}', f'sub: {js(d["sub"])}',
             f'high: {js(d["high"])}', f'low: {js(d["low"])}',
             f'pop: {js(d["pop"])}']
        if 'wind' in d:
            f.append(f'wind: {js(d["wind"])}')
        lines.append('    { ' + ', '.join(f) + ' }')
    return f'''/* AVIVA KANNAI VISION 天気予報 データ（横浜）
   気象庁（横浜地方気象台）の予報をもとに、毎日 5時・17時の発表後に GitHub Actions（tools/update_weather.py）が
   このファイルを作り直し、そのあと Claude が「ひとこと」を書き直して Claude 上のページにも反映します。
   days：日付順（17時発表でも今日から）。page は「今日以降の最初の日」を“きょう”、次を“あした”、残りを週間として表示します。
   icon / sub：sun / cloud / rain / snow（sub は「時々・一時・のち」の天気。なければ空）
   pop：降水確率。短期予報の日は [0-6時, 6-12時, 12-18時, 18-24時]（過ぎた時間帯は null）、週間の日は数字1つ。
   high / low：横浜の最高・最低気温（不明なら null）
   fmt: 2（夜も今日から）
   jma: {rep.isoformat()} / {week_rep} */
window.KV_WEATHER = {{
  updated: {js(now.strftime('%Y-%m-%d %H:%M'))},
  issued: {js(f'{rep.month}/{rep.day} {rep.hour}時 横浜地方気象台発表')},
  area: "横浜（関内）",
  comment: {js(comment)},
  days: [
{(','+chr(10)).join(lines)}
  ]
}};
'''


def current_marker():
    try:
        m = re.search(r'jma: (\S+) / (\S+) \*/', open(OUT, encoding='utf-8').read())
        return (m.group(1), m.group(2)) if m else None
    except OSError:
        return None


def main():
    if '--json' in sys.argv:
        data = json.load(open(sys.argv[sys.argv.index('--json') + 1], encoding='utf-8'))
    else:
        req = urllib.request.Request(URL, headers={'User-Agent': 'aviva-kannai-vision weather updater'})
        with urllib.request.urlopen(req, timeout=30) as r:
            data = json.load(r)
    rep, week_rep, days = build(data)
    old = current_marker()
    if old and 'fmt: 2' not in open(OUT, encoding='utf-8').read():
        old = None                                    # 書式が変わった（夜も今日から）ので一度作り直す
    new = (rep.isoformat(), week_rep)
    if old and '--force' not in sys.argv:
        if new == old:
            print('同じ発表のため変更なし:', new[0]); return
        if tdate(new[0]) < tdate(old[0]):
            print('いまのファイルより古い発表のため変更なし:', new[0]); return
    now = dt.datetime.now(JST)
    open(OUT, 'w', encoding='utf-8').write(render(rep, week_rep, days, make_comment(days, rep), now))
    print('更新:', rep.isoformat(), '/', week_rep)


if __name__ == '__main__':
    main()
