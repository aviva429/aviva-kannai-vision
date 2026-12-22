/* AVIVA KANNAI VISION 天気予報 データ（横浜）
   気象庁（横浜地方気象台）の予報をもとに、毎日 5時・17時の発表後に GitHub Actions（tools/update_weather.py）が
   このファイルを作り直し、そのあと Claude が「ひとこと」を書き直して Claude 上のページにも反映します。
   days：日付順（17時発表でも今日から）。page は「今日以降の最初の日」を“きょう”、次を“あした”、残りを週間として表示します。
   icon / sub：sun / cloud / rain / snow（sub は「時々・一時・のち」の天気。なければ空）
   pop：降水確率。短期予報の日は [0-6時, 6-12時, 12-18時, 18-24時]（過ぎた時間帯は null）、週間の日は数字1つ。
   high / low：横浜の最高・最低気温（不明なら null）
   fmt: 2（夜も今日から）
   jma: 2026-12-22T17:00:00+09:00 / 2026-12-22T17:00:00+09:00 */
window.KV_WEATHER = {
  updated: "2026-12-22 17:48",
  issued: "12/22 17時 横浜地方気象台発表",
  area: "横浜（関内）",
  comment: "あしたは晴れのち夕方からくもり、夜遅くは所により雨。イブとクリスマスは一時雨の予報なので傘があると安心です。",
  days: [
    { date: "2026-12-22", weather: "晴れ 夜遅くくもり", icon: "sun", sub: "cloud", high: 11, low: 2, pop: [null, null, null, 0], wind: "東の風 後 北の風" },
    { date: "2026-12-23", weather: "晴れ 夕方からくもり 所により 夜遅く雨", icon: "sun", sub: "cloud", high: 13, low: 4, pop: [0, 0, 0, 40], wind: "北の風 日中 東の風" },
    { date: "2026-12-24", weather: "くもり 一時 雨", icon: "cloud", sub: "rain", high: 13, low: 5, pop: 50 },
    { date: "2026-12-25", weather: "くもり 一時 雨", icon: "cloud", sub: "rain", high: 13, low: 8, pop: 60 },
    { date: "2026-12-26", weather: "くもり", icon: "cloud", sub: "", high: 12, low: 4, pop: 40 },
    { date: "2026-12-27", weather: "晴れ 時々 くもり", icon: "sun", sub: "cloud", high: 9, low: 2, pop: 20 },
    { date: "2026-12-28", weather: "晴れ 時々 くもり", icon: "sun", sub: "cloud", high: 10, low: 3, pop: 20 },
    { date: "2026-12-29", weather: "くもり 時々 晴れ", icon: "cloud", sub: "sun", high: 13, low: 4, pop: 30 }
  ]
};
