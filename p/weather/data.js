/* AVIVA KANNAI VISION 天気予報 データ（横浜）
   気象庁（横浜地方気象台）の予報をもとに、毎日 5時・17時の発表後に GitHub Actions（tools/update_weather.py）が
   このファイルを作り直し、そのあと Claude が「ひとこと」を書き直して Claude 上のページにも反映します。
   days：日付順。page は「今日以降の最初の日」を“きょう”、次を“あした”、残りを週間として表示します。
   icon / sub：sun / cloud / rain / snow（sub は「時々・一時・のち」の天気。なければ空）
   pop：降水確率。短期予報の日は [0-6時, 6-12時, 12-18時, 18-24時]（過ぎた時間帯は null）、週間の日は数字1つ。
   high / low：横浜の最高・最低気温（不明なら null）
   jma: 2026-12-11T05:00:00+09:00 / 2026-12-10T17:00:00+09:00 */
window.KV_WEATHER = {
  updated: "2026-12-11 06:22",
  issued: "12/11 5時 横浜地方気象台発表",
  area: "横浜（関内）",
  comment: "きょうは雨の心配は少なそうです。週末は雨の心配が少なめです。",
  days: [
    { date: "2026-12-11", weather: "くもり 所により 明け方雨", icon: "cloud", sub: "rain", high: 13, low: null, pop: [null, 20, 10, 10], wind: "北の風" },
    { date: "2026-12-12", weather: "くもり 昼前から 時々 晴れ 所により 朝まで雨", icon: "cloud", sub: "sun", high: 14, low: 10, pop: [30, 20, 20, 20], wind: "北の風" },
    { date: "2026-12-13", weather: "くもり", icon: "cloud", sub: "", high: 13, low: 8, pop: 40 },
    { date: "2026-12-14", weather: "くもり 時々 雨", icon: "cloud", sub: "rain", high: 9, low: 6, pop: 80 },
    { date: "2026-12-15", weather: "晴れ 時々 くもり", icon: "sun", sub: "cloud", high: 10, low: 5, pop: 20 },
    { date: "2026-12-16", weather: "くもり", icon: "cloud", sub: "", high: 11, low: 4, pop: 40 },
    { date: "2026-12-17", weather: "くもり 一時 雨", icon: "cloud", sub: "rain", high: 11, low: 5, pop: 50 }
  ]
};
