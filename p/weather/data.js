/* AVIVA KANNAI VISION 天気予報 データ（横浜）
   気象庁（横浜地方気象台）の予報をもとに、毎日 朝・夕方 Claudeがこのファイルだけを書き換えます。
   days：日付順。page は「今日以降の最初の日」を“きょう”、次を“あした”、残りを週間として表示します。
   icon / sub：sun / cloud / rain / snow（sub は「時々・一時・のち」の天気。なければ空）
   pop：降水確率。短期予報の日は [0-6時, 6-12時, 12-18時, 18-24時]（過ぎた時間帯は null）、週間の日は数字1つ。
   high / low：横浜の最高・最低気温（不明なら null） */
window.KV_WEATHER = {
  updated: "2026-12-09 13:30",
  issued: "12/9 5時 横浜地方気象台発表",
  area: "横浜（関内）",
  comment: "きょうは昼過ぎまで雨が降ったりやんだり。お出かけには傘をどうぞ。週末の土曜は晴れ間が広がる見込みです。",
  days: [
    { date: "2026-12-09", weather: "雨 昼過ぎまで時々くもり", icon: "rain", sub: "cloud", high: 15, low: null, pop: [null, 50, 60, 50], wind: "北の風" },
    { date: "2026-12-10", weather: "くもり 時々 雨", icon: "cloud", sub: "rain", high: 10, low: 9, pop: [50, 40, 50, 60], wind: "北の風" },
    { date: "2026-12-11", weather: "雨のち くもり", icon: "rain", sub: "cloud", high: 13, low: 6, pop: 50 },
    { date: "2026-12-12", weather: "晴れ 時々 くもり", icon: "sun", sub: "cloud", high: 14, low: 8, pop: 20 },
    { date: "2026-12-13", weather: "くもり 時々 晴れ", icon: "cloud", sub: "sun", high: 13, low: 8, pop: 30 },
    { date: "2026-12-14", weather: "くもり 一時 雨", icon: "cloud", sub: "rain", high: 9, low: 5, pop: 50 },
    { date: "2026-12-15", weather: "晴れ 時々 くもり", icon: "sun", sub: "cloud", high: 10, low: 4, pop: 20 }
  ]
};
