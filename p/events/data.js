/* AVIVA KANNAI VISION 週末イベント データ
   毎週木曜の朝にClaudeが調べて、このファイルだけを書き換えて更新します。
   from / until：開催期間（YYYY-MM-DD）。until を過ぎたイベントは自動で非表示になります。
   cat：xmas / music / market / family / sports / art / food のどれか */
window.KV_EVENTS = {
  updated: "2026-12-09",
  weekend: { label: "12/12（土）・13（日）", start: "2026-12-12", end: "2026-12-13" },
  events: [
    {
      cat: "xmas", catLabel: "クリスマス",
      title: "BALLPARK Xmas YOKOHAMA KANNAI 2026",
      venue: "横浜公園",
      date: "12/25（金）まで開催中",
      time: "マーケット 11:00〜21:00 ／ イルミネーション 16:00〜23:00",
      price: "入場無料（一部有料）",
      note: "クリスマスマーケットとイルミネーション。BASEGATE横浜関内・日本大通りでも連動企画",
      from: "2026-11-20", until: "2026-12-25"
    },
    {
      cat: "market", catLabel: "マーケット",
      title: "YOKOHAMA STYLE FESTIVAL",
      venue: "日本大通り（歩行者天国）",
      date: "12/12（土）・13（日）",
      time: "11:00〜18:00",
      price: "入場無料",
      note: "地球にやさしい暮らしの見本市。フード・マーケット・ワークショップ・ステージ",
      from: "2026-12-12", until: "2026-12-13"
    },
    {
      cat: "family", catLabel: "ファミリー",
      title: "JR関内駅前 クリスマス特別企画",
      venue: "BASEGATE横浜関内 セントラルプラザ（関内駅南口前）",
      date: "12/12（土）・13（日）",
      time: "10:00〜16:00",
      price: "撮影会は整理券制（参加条件あり）",
      note: "Suicaのペンギン撮影会や、クリスマス限定エキタグのグッズ引換",
      from: "2026-12-12", until: "2026-12-13"
    },
    {
      cat: "xmas", catLabel: "クリスマス",
      title: "Christmas Market in 横浜赤レンガ倉庫",
      venue: "横浜赤レンガ倉庫 イベント広場・赤レンガパーク",
      date: "12/25（金）まで開催中",
      time: "11:00〜22:00",
      price: "入場500円〜（無料エリアあり）",
      note: "高さ約11mの生木ツリーとドイツグルメ。12/12〜18は移動型写真館の撮影企画",
      from: "2026-11-20", until: "2026-12-25"
    },
    {
      cat: "music", catLabel: "コンサート",
      title: "奥華子 CONCERT TOUR 2026 -弾き語り-",
      venue: "関内ホール 大ホール",
      date: "12/12（土）",
      time: "",
      price: "チケット制",
      note: "関内ホールで弾き語りのコンサート",
      from: "2026-12-12", until: "2026-12-12"
    },
    {
      cat: "music", catLabel: "ライブ",
      title: "赤レンガ倉庫 クリスマスライブ",
      venue: "横浜赤レンガ倉庫1号館 3Fホール",
      date: "12/12（土）・13（日）",
      time: "",
      price: "チケット制",
      note: "12日 椎名慶治 ／ 13日 奇妙礼太郎・矢井田瞳、May J.",
      from: "2026-12-12", until: "2026-12-13"
    }
  ],
  next: [
    { date: "12/16（水）", title: "Bリーグ 横浜ビー・コルセアーズ vs 広島ドラゴンフライズ", venue: "横浜BUNTAI" },
    { date: "12/19（土）・20（日）", title: "BMSG TRAINEE SHOWCASE 2026 WINTER", venue: "横浜BUNTAI" }
  ],
  news: []
};
