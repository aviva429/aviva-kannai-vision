/* AVIVA KANNAI VISION 天気予報 データ（横浜）
   気象庁（横浜地方気象台）の予報をもとに、毎日 5時・17時の発表後に GitHub Actions（tools/update_weather.py）が
   このファイルを作り直し、そのあと Claude が「ひとこと」を書き直して Claude 上のページにも反映します。
   days：日付順。page は「今日以降の最初の日」を“きょう”、次を“あした”、残りを週間として表示します。
   icon / sub：sun / cloud / rain / snow（sub は「時々・一時・のち」の天気。なければ空）
   pop：降水確率。短期予報の日は [0-6時, 6-12時, 12-18時, 18-24時]（過ぎた時間帯は null）、週間の日は数字1つ。
   high / low：横浜の最高・最低気温（不明なら null）
   jma: 2026-12-12T05:00:00+09:00 / 2026-12-11T17:00:00+09:00 */
window.KV_WEATHER = {
  updated: "2026-12-12 06:14",
  issued: "12/12 5時 横浜地方気象台発表",
  area: "横浜（関内）",
  comment: "きょうは昼過ぎから晴れ間も。あすの日曜は夜遅くから雨、月曜は冷たい雨の予報です。お帰りが遅い日は傘があると安心です。",
  days: [
    { date: "2026-12-12", weather: "くもり 昼過ぎから 時々 晴れ 所により 朝まで雨", icon: "cloud", sub: "sun", high: 15, low: null, pop: [null, 20, 10, 0], wind: "北の風 日中 東の風" },
    { date: "2026-12-13", weather: "くもり 夜遅く雨", icon: "cloud", sub: "rain", high: 12, low: 7, pop: [0, 0, 10, 60], wind: "北の風 日中 北東の風" },
    { date: "2026-12-14", weather: "雨 時々 止む", icon: "rain", sub: "", high: 9, low: 7, pop: 80 },
    { date: "2026-12-15", weather: "晴れ 時々 くもり", icon: "sun", sub: "cloud", high: 10, low: 5, pop: 20 },
    { date: "2026-12-16", weather: "くもり", icon: "cloud", sub: "", high: 11, low: 3, pop: 40 },
    { date: "2026-12-17", weather: "くもり 一時 雨", icon: "cloud", sub: "rain", high: 13, low: 5, pop: 50 },
    { date: "2026-12-18", weather: "くもり", icon: "cloud", sub: "", high: 16, low: 10, pop: 40 }
  ]
};
