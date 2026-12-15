/* AVIVA KANNAI VISION まとめ再生の設定
   cycle：1周の目標秒数（5分＝300秒）。
   items：流すコンテンツ。sec＝目安の秒数（ニュース・イベント・ランキングは中身の件数から自動で計算して、全部見られる長さにする）、
          fill:true＝1周がcycle秒になるよう残り時間を受け持つ（min＝最低秒数）、keep:true＝軽量版で1周5分に収めるときも秒数を縮めない、color＝コンテンツの色、until＝この日まで流す、on:false で一時停止
   order：時間帯ごとの流す順番（日本時間）。from〜to時の間はその順番でくり返す
   2026-12-16〜：分割レイアウトのメイン枠（1280×720）用の版（main.html／天気は mini.html）に切り替え。
   ビジョンは P2.5（約1200×675ドット）のため。1画面用の元の版（index.html）もそのまま残している */
window.KV_PLAYLIST = {
  cycle: 300,
  items: {
    weather:   { title: "天気予報",         en: "WEATHER",       path: "p/weather/mini.html",    sec: 45, color: "#0096D6", fill: true, min: 20 },
    news:      { title: "ニュース",         en: "NEWS",          path: "p/news/main.html",       sec: 71, color: "#1F4E9C" },
    events:    { title: "週末イベント",     en: "WEEKEND EVENTS",path: "p/events/main.html",     sec: 41, color: "#1E8A4C" },
    blood:     { title: "血液型占い",       en: "FORTUNE",       path: "p/blood/main.html",      sec: 20, color: "#E6007E", keep: true },
    ent:       { title: "エンタメトレンド", en: "ENTERTAINMENT", path: "p/ent/main.html",        sec: 51, color: "#8A3FD1" },
    kana:      { title: "神奈川ランキング", en: "KANAGAWA RANKING", path: "p/kana/main.html",    sec: 100, color: "#D99A00" },
    countdown: { title: "新台導入カウントダウン", en: "COUNTDOWN", path: "p/countdown/index.html", sec: 30, color: "#E60012", until: "2026-12-28", on: false, keep: true }
  },
  order: [
    { from: 6,  to: 11, list: ["weather", "news", "blood", "countdown", "events", "ent", "kana"] },
    { from: 11, to: 17, list: ["news", "countdown", "events", "blood", "weather", "ent", "kana"] },
    { from: 17, to: 30, list: ["events", "countdown", "ent", "blood", "news", "weather", "kana"] }
  ]
};
