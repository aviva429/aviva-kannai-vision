/* AVIVA KANNAI VISION 週末イベント データ
   毎週木曜の朝にClaudeが調べて、このファイルだけを書き換えて更新します。
   from / until：開催期間（YYYY-MM-DD）。until を過ぎたイベントは自動で非表示になります。
   cat：xmas / music / market / family / sports / art / food のどれか */
window.KV_EVENTS = {
  updated: "2026-12-17",
  weekend: { label: "12/19（土）・20（日）", start: "2026-12-19", end: "2026-12-20" },
  events: [
    {
      cat: "xmas", catLabel: "クリスマス",
      title: "BALLPARK Xmas YOKOHAMA KANNAI 2026",
      venue: "横浜公園",
      date: "12/25（金）まで開催中",
      time: "マーケット 11:00〜21:00 ／ イルミネーション 16:00〜23:00",
      price: "入場無料（一部有料）",
      note: "クリスマスマーケットとイルミネーション。日本大通り・BASEGATE横浜関内でも連動企画",
      from: "2026-11-20", until: "2026-12-25"
    },
    {
      cat: "family", catLabel: "ファミリー",
      title: "ムーミン MEET & GREET",
      venue: "横浜公園（BALLPARK Xmas 会場内）",
      date: "12/20（日）",
      time: "11:00 ／ 13:00 ／ 15:00",
      price: "",
      note: "ムーミンがクリスマス会場に登場するグリーティング。1日3回",
      from: "2026-12-20", until: "2026-12-20"
    },
    {
      cat: "family", catLabel: "ファミリー",
      title: "ハイスクールB-PARK",
      venue: "横浜スタジアム",
      date: "12/19（土）",
      time: "10:00〜13:00",
      price: "参加無料（DeNAアカウントが必要）",
      note: "高校野球部員と一緒に、投げる・打つ・走るを体験。未就学児（年中以上）〜小学生向け",
      from: "2026-12-19", until: "2026-12-19"
    },
    {
      cat: "music", catLabel: "ライブ",
      title: "BMSG TRAINEE SHOWCASE 2026 WINTER",
      venue: "横浜BUNTAI",
      date: "12/19（土）・20（日）",
      time: "",
      price: "チケット完売",
      note: "BMSGのトレーニーによるショーケース。過去最大規模の会場で2日間",
      from: "2026-12-19", until: "2026-12-20"
    },
    {
      cat: "xmas", catLabel: "クリスマス",
      title: "Winter Wonder X'mas 2026",
      venue: "山下公園（おまつり広場近辺）",
      date: "12/19（土）・20（日）ほか",
      time: "キャンドルナイト 日没〜20:00",
      price: "入場無料（スケートリンクは有料）",
      note: "キャンドルとイルミネーションの夜。サンタ仮装で滑るスケートやミニトレインも",
      from: "2026-12-05", until: "2026-12-25"
    },
    {
      cat: "xmas", catLabel: "クリスマス",
      title: "Christmas Market in 横浜赤レンガ倉庫",
      venue: "横浜赤レンガ倉庫 イベント広場・赤レンガパーク",
      date: "12/25（金）まで開催中",
      time: "11:00〜22:00",
      price: "入場500円〜（無料エリアあり）",
      note: "大きな生木ツリーとドイツ風のグルメ・雑貨。クリスマス直前の週末",
      from: "2026-11-20", until: "2026-12-25"
    }
  ],
  next: [
    { date: "12/24（木）", title: "関内ホール40周年記念 小山実稚恵 ピアノリサイタル", venue: "関内ホール 大ホール" },
    { date: "12/26（土）・27（日）", title: "Bリーグ 横浜ビー・コルセアーズ vs 仙台89ERS", venue: "横浜BUNTAI" }
  ],
  news: []
};
