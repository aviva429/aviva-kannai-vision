/* AVIVA KANNAI VISION 天気予報 データ（横浜）
   気象庁（横浜地方気象台）の予報をもとに、毎日 朝・夕方 Claudeがこのファイルだけを書き換えます。
   days：日付順。page は「今日以降の最初の日」を“きょう”、次を“あした”、残りを週間として表示します。
   icon / sub：sun / cloud / rain / snow（sub は「時々・一時・のち」の天気。なければ空）
   pop：降水確率。短期予報の日は [0-6時, 6-12時, 12-18時, 18-24時]（過ぎた時間帯は null）、週間の日は数字1つ。
   high / low：横浜の最高・最低気温（不明なら null） */
window.KV_WEATHER = {
  updated: "2026-12-10 05:25",
  issued: "12/10 5時 横浜地方気象台発表",
  area: "横浜（関内）",
  comment: "きょうは昼過ぎから雨の予報です。お出かけには傘をお忘れなく。週末はくもり時々晴れで、過ごしやすい空模様です。",
  days: [
    { date: "2026-12-10", weather: "くもり 昼過ぎから雨", icon: "cloud", sub: "rain", high: 10, low: null, pop: [null, 40, 80, 80], wind: "北の風" },
    { date: "2026-12-11", weather: "くもり 明け方まで雨", icon: "cloud", sub: "rain", high: 13, low: 8, pop: [60, 20, 10, 10], wind: "北の風 後 東の風" },
    { date: "2026-12-12", weather: "くもり 時々 晴れ", icon: "cloud", sub: "sun", high: 14, low: 9, pop: 30 },
    { date: "2026-12-13", weather: "くもり 時々 晴れ", icon: "cloud", sub: "sun", high: 13, low: 8, pop: 40 },
    { date: "2026-12-14", weather: "くもり 時々 雨", icon: "cloud", sub: "rain", high: 11, low: 7, pop: 70 },
    { date: "2026-12-15", weather: "晴れ 時々 くもり", icon: "sun", sub: "cloud", high: 11, low: 5, pop: 20 },
    { date: "2026-12-16", weather: "くもり", icon: "cloud", sub: "", high: 11, low: 4, pop: 40 }
  ]
};
