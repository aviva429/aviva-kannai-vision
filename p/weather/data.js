/* AVIVA KANNAI VISION 天気予報 データ（横浜）
   気象庁（横浜地方気象台）の予報をもとに、毎日 5時・17時の発表後に GitHub Actions（tools/update_weather.py）が
   このファイルを作り直し、そのあと Claude が「ひとこと」を書き直して Claude 上のページにも反映します。
   days：日付順。page は「今日以降の最初の日」を“きょう”、次を“あした”、残りを週間として表示します。
   icon / sub：sun / cloud / rain / snow（sub は「時々・一時・のち」の天気。なければ空）
   pop：降水確率。短期予報の日は [0-6時, 6-12時, 12-18時, 18-24時]（過ぎた時間帯は null）、週間の日は数字1つ。
   high / low：横浜の最高・最低気温（不明なら null）
   jma: 2026-12-16T05:00:00+09:00 / 2026-12-15T17:00:00+09:00 */
window.KV_WEATHER = {
  updated: "2026-12-16 06:15",
  issued: "12/16 5時 横浜地方気象台発表",
  area: "横浜（関内）",
  comment: "きょうは昼前まで所により雨。あしたは朝から昼過ぎまで雨で最高8℃と冷えます。傘と暖かい上着を。日曜も雨模様です。",
  days: [
    { date: "2026-12-16", weather: "くもり 所により 昼前まで雨", icon: "cloud", sub: "rain", high: 10, low: null, pop: [null, 30, 10, 10], wind: "北の風" },
    { date: "2026-12-17", weather: "くもり 朝から昼過ぎ雨", icon: "cloud", sub: "rain", high: 8, low: 5, pop: [30, 90, 60, 0], wind: "北の風" },
    { date: "2026-12-18", weather: "晴れ 時々 くもり", icon: "sun", sub: "cloud", high: 16, low: 9, pop: 20 },
    { date: "2026-12-19", weather: "くもり", icon: "cloud", sub: "", high: 13, low: 8, pop: 40 },
    { date: "2026-12-20", weather: "くもり 時々 雨", icon: "cloud", sub: "rain", high: 9, low: 6, pop: 60 },
    { date: "2026-12-21", weather: "くもり", icon: "cloud", sub: "", high: 10, low: 5, pop: 40 },
    { date: "2026-12-22", weather: "くもり", icon: "cloud", sub: "", high: 12, low: 5, pop: 40 }
  ]
};
