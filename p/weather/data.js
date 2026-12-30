/* AVIVA KANNAI VISION 天気予報 データ（横浜）
   気象庁（横浜地方気象台）の予報をもとに、毎日 5時・17時の発表後に GitHub Actions（tools/update_weather.py）が
   このファイルを作り直し、そのあと Claude が「ひとこと」を書き直して Claude 上のページにも反映します。
   days：日付順（17時発表でも今日から）。page は「今日以降の最初の日」を“きょう”、次を“あした”、残りを週間として表示します。
   icon / sub：sun / cloud / rain / snow（sub は「時々・一時・のち」の天気。なければ空）
   pop：降水確率。短期予報の日は [0-6時, 6-12時, 12-18時, 18-24時]（過ぎた時間帯は null）、週間の日は数字1つ。
   high / low：横浜の最高・最低気温（不明なら null）
   fmt: 2（夜も今日から）
   jma: 2026-12-30T17:00:00+09:00 / 2026-12-30T17:00:00+09:00 */
window.KV_WEATHER = {
  updated: "2026-12-30 17:48",
  issued: "12/30 17時 横浜地方気象台発表",
  area: "横浜（関内）",
  comment: "今夜は冷え込みます。あす大みそかは夜に雨の予報、お帰りの傘をお忘れなく。元日は一時雨、2日からは晴れ間が広がる見込みです。",
  days: [
    { date: "2026-12-30", weather: "晴れ 夜くもり", icon: "sun", sub: "cloud", high: 11, low: 2, pop: [null, null, null, 10], wind: "北の風" },
    { date: "2026-12-31", weather: "くもり 時々 晴れ夜雨", icon: "cloud", sub: "sun", high: 10, low: 3, pop: [10, 0, 20, 80], wind: "北の風 後 やや強く" },
    { date: "2027-01-01", weather: "晴れ 一時 雨", icon: "sun", sub: "rain", high: 15, low: 2, pop: 50 },
    { date: "2027-01-02", weather: "晴れ 時々 くもり", icon: "sun", sub: "cloud", high: 10, low: 2, pop: 20 },
    { date: "2027-01-03", weather: "晴れ 時々 くもり", icon: "sun", sub: "cloud", high: 9, low: 3, pop: 20 },
    { date: "2027-01-04", weather: "晴れ 時々 くもり", icon: "sun", sub: "cloud", high: 10, low: 2, pop: 20 },
    { date: "2027-01-05", weather: "晴れ 時々 くもり", icon: "sun", sub: "cloud", high: 11, low: 3, pop: 20 },
    { date: "2027-01-06", weather: "晴れ 時々 くもり", icon: "sun", sub: "cloud", high: 10, low: 3, pop: 20 }
  ]
};
