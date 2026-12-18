/* AVIVA KANNAI VISION まとめ再生の設定
   cycle：1周の目標秒数（5分＝300秒）。
   items：流すコンテンツ。sec＝目安の秒数（ニュース・イベント・ランキングは中身の件数から自動で計算して、全部見られる長さにする）、
          fill:true＝1周がcycle秒になるよう残り時間を受け持つ（min＝最低秒数）、keep:true＝軽量版で1周5分に収めるときも秒数を縮めない、color＝コンテンツの色、until＝この日まで流す、on:false で一時停止
   order：時間帯ごとの流す順番（日本時間）。from〜to時の間はその順番でくり返す
   slot：持ち時間（秒）。2026-12-16〜 1周を毎回ほぼ同じ長さ（約4分50秒）にするため、コンテンツごとに固定。
          ページには slot と turn（何周目か）を渡し、持ち時間に入りきらない分（ニュースの9本目など）は次の周の頭に回す。
          中身が持ち時間より少ないときは、その分だけ早く次へ進む（途中で切ったり、同じものを繰り返したりしない）
   opening:true＝そのコンテンツのオープニング（赤いパネル＋ロゴ＋名前＋アビわん・約2.7秒）を切り替え画面に使う（2026-12-16〜）
   2026-12-18〜 血液型占いは時間帯で2種類：〜9:59 は blood＝機種版（相性のいい機種）、10時以降は bloodpm（12/18 に12時→10時へ変更）＝普通の占い版（ラッキーアイテム・フード。順位は同じ）
   2026-12-18〜 ニュースを外した分、週末イベント 60→80秒・神奈川なんでもランキング 75→120秒に延ばし、毎周すべて見られる長さに（1周 約4分50秒）
   2026-12-18〜 ニュースは右下の枠（p/news/mini.html）に固定したため、まとめ再生からは外した（設定 news は残してあるので order に戻せば復活）
   2026-12-16〜 構成：ニュース → 週末イベント → 神奈川ランキング → エンタメトレンド → 血液型占い（天気は右上の枠に常時表示）
   2026-12-16〜：分割レイアウトのメイン枠（1280×720）用の版（main.html／天気は mini.html）に切り替え。
   ビジョンは P2.5（約1200×675ドット）のため。1画面用の元の版（index.html）もそのまま残している */
window.KV_PLAYLIST = {
  cycle: 300,
  items: {
    weather:   { title: "天気予報",         en: "WEATHER",       path: "p/weather/mini.html",    sec: 45, color: "#0096D6", fill: true, min: 20 },
    news:      { title: "ニュース",         en: "NEWS",          path: "p/news/main.html",       sec: 99, slot: 112, opening: true, color: "#1F4E9C" },
    events:    { title: "週末イベント",     en: "WEEKEND EVENTS",path: "p/events/main.html",     sec: 41, slot: 80, opening: true, color: "#1E8A4C" },
    blood:     { title: "血液型占い",       en: "FORTUNE",       path: "p/blood/main.html",      sec: 20, slot: 20, opening: true, color: "#E6007E", keep: true },
    bloodpm:   { title: "血液型占い",       en: "FORTUNE",       path: "p/blood/normal.html",    sec: 20, slot: 20, opening: true, color: "#E6007E", keep: true },
    ent:       { title: "エンタメトレンド", en: "ENTERTAINMENT", path: "p/ent/main.html",        sec: 59, slot: 60, opening: true, color: "#8A3FD1" },
    kana:      { title: "神奈川なんでもランキング", en: "KANAGAWA RANKING", path: "p/kana/main.html",    sec: 100, slot: 120, opening: true, color: "#D99A00" },
    countdown: { title: "新台導入カウントダウン", en: "COUNTDOWN", path: "p/countdown/index.html", sec: 30, color: "#E60012", until: "2026-12-28", on: false, keep: true }
  },
  order: [
    { from: 0, to: 10, list: ["events", "countdown", "kana", "ent", "blood"] },
    { from: 10, to: 30, list: ["events", "countdown", "kana", "ent", "bloodpm"] }
  ]
};
