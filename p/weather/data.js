/* AVIVA KANNAI VISION 天気予報 データ（横浜）
   気象庁（横浜地方気象台）の予報をもとに、毎日 5時・17時の発表後に GitHub Actions（tools/update_weather.py）が
   このファイルを作り直し、そのあと Claude が「ひとこと」を書き直して Claude 上のページにも反映します。
   days：日付順。page は「今日以降の最初の日」を“きょう”、次を“あした”、残りを週間として表示します。
   icon / sub：sun / cloud / rain / snow（sub は「時々・一時・のち」の天気。なければ空）
   pop：降水確率。短期予報の日は [0-6時, 6-12時, 12-18時, 18-24時]（過ぎた時間帯は null）、週間の日は数字1つ。
   high / low：横浜の最高・最低気温（不明なら null）
   jma: 2026-12-17T05:00:00+09:00 / 2026-12-16T17:00:00+09:00 */
window.KV_WEATHER = {
  updated: "2026-12-17 05:45",
  issued: "12/17 5時 横浜地方気象台発表",
  area: "横浜（関内）",
  comment: "きょうは昼過ぎまで雨の予報、お出かけには傘をお持ちください。夕方からは止む見込みです。日曜は時々雨で冷え込みそうです。",
  days: [
    { date: "2026-12-17", weather: "くもり 朝から昼過ぎ雨", icon: "cloud", sub: "rain", high: 10, low: null, pop: [null, 100, 70, 0], wind: "北の風" },
    { date: "2026-12-18", weather: "晴れ", icon: "sun", sub: "", high: 16, low: 8, pop: [0, 0, 0, 0], wind: "北の風" },
    { date: "2026-12-19", weather: "くもり", icon: "cloud", sub: "", high: 14, low: 8, pop: 40 },
    { date: "2026-12-20", weather: "くもり 時々 雨", icon: "cloud", sub: "rain", high: 9, low: 5, pop: 60 },
    { date: "2026-12-21", weather: "くもり 一時 雨", icon: "cloud", sub: "rain", high: 8, low: 4, pop: 50 },
    { date: "2026-12-22", weather: "くもり", icon: "cloud", sub: "", high: 11, low: 5, pop: 40 },
    { date: "2026-12-23", weather: "くもり 時々 晴れ", icon: "cloud", sub: "sun", high: 12, low: 5, pop: 30 }
  ]
};
