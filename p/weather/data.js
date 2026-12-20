/* AVIVA KANNAI VISION 天気予報 データ（横浜）
   気象庁（横浜地方気象台）の予報をもとに、毎日 5時・17時の発表後に GitHub Actions（tools/update_weather.py）が
   このファイルを作り直し、そのあと Claude が「ひとこと」を書き直して Claude 上のページにも反映します。
   days：日付順（17時発表でも今日から）。page は「今日以降の最初の日」を“きょう”、次を“あした”、残りを週間として表示します。
   icon / sub：sun / cloud / rain / snow（sub は「時々・一時・のち」の天気。なければ空）
   pop：降水確率。短期予報の日は [0-6時, 6-12時, 12-18時, 18-24時]（過ぎた時間帯は null）、週間の日は数字1つ。
   high / low：横浜の最高・最低気温（不明なら null）
   fmt: 2（夜も今日から）
   jma: 2026-12-20T17:00:00+09:00 / 2026-12-20T17:00:00+09:00 */
window.KV_WEATHER = {
  updated: "2026-12-20 17:44",
  issued: "12/20 17時 横浜地方気象台発表",
  area: "横浜（関内）",
  comment: "あしたは雪の予報です。暖かくして、足元に気をつけてお越しください。寒くなるので暖かい服装でどうぞ。週末は雨の心配が少なめです。",
  days: [
    { date: "2026-12-20", weather: "雪か雨", icon: "rain", sub: "snow", high: 10, low: 6, pop: [null, null, null, 80], wind: "北の風 後 やや強く" },
    { date: "2026-12-21", weather: "雪か雨 昼前からくもり", icon: "rain", sub: "snow", high: 6, low: 3, pop: [60, 60, 30, 10], wind: "北の風 はじめ やや強く" },
    { date: "2026-12-22", weather: "晴れ 時々 くもり", icon: "sun", sub: "cloud", high: 11, low: 3, pop: 10 },
    { date: "2026-12-23", weather: "晴れ 時々 くもり", icon: "sun", sub: "cloud", high: 13, low: 4, pop: 20 },
    { date: "2026-12-24", weather: "くもり", icon: "cloud", sub: "", high: 14, low: 6, pop: 40 },
    { date: "2026-12-25", weather: "くもり 一時 雨", icon: "cloud", sub: "rain", high: 13, low: 7, pop: 50 },
    { date: "2026-12-26", weather: "くもり 時々 晴れ", icon: "cloud", sub: "sun", high: 13, low: 5, pop: 30 },
    { date: "2026-12-27", weather: "晴れ 時々 くもり", icon: "sun", sub: "cloud", high: 11, low: 4, pop: 30 }
  ]
};
