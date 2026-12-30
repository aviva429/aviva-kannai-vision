/* AVIVA KANNAI VISION 週末イベント データ
   毎週木曜の朝にClaudeが調べて、このファイルだけを書き換えて更新します。
   from / until：開催期間（YYYY-MM-DD）。until を過ぎたイベントは自動で非表示になります。
   cat：xmas / music / market / family / sports / art / food のどれか */
window.KV_EVENTS = {
  updated: "2026-12-31",
  weekend: { label: "1/2（土）・3（日）", start: "2027-01-02", end: "2027-01-03" },
  events: [
    {
      cat: "sports", catLabel: "スポーツ",
      title: "Bリーグ 横浜ビー・コルセアーズ vs アルティーリ千葉",
      venue: "横浜BUNTAI",
      date: "1/2（土）・3（日）",
      time: "TIP-OFF 15:05",
      price: "",
      note: "新年最初のホーム2連戦。関内駅南口から徒歩6分。3日は来場者先着2,000名に横浜のお菓子のプレゼントあり",
      from: "2027-01-02", until: "2027-01-03"
    },
    {
      cat: "family", catLabel: "お正月",
      title: "ランドマークプラザ・MARK IS みなとみらい 新春イベント",
      venue: "ランドマークプラザ・MARK IS みなとみらい",
      date: "1/2（土）・3（日）",
      time: "2日 獅子舞 11:00〜15:30（両館を交互に巡回）／ 3日 書初めパフォーマンス 11:00〜11:30（MARK IS 1F）",
      price: "観覧無料",
      note: "2日は獅子舞が館内を練り歩き、3日は書道家のライブ書初め。福袋の初売りとあわせて",
      from: "2027-01-02", until: "2027-01-03"
    },
    {
      cat: "family", catLabel: "ファミリー",
      title: "Winter Wonder Park Yokohama 2026-27",
      venue: "山下公園（おまつり広場近辺）",
      date: "2/28（日）まで開催中",
      time: "11:00〜21:00（受付は20:00まで）",
      price: "入場無料（スケート 大人1,200円・小人1,000円）",
      note: "海辺の屋外スケートパーク。1/12までは毎日11時から営業。初滑りにどうぞ",
      from: "2026-12-05", until: "2027-02-28"
    },
    {
      cat: "art", catLabel: "イルミネーション",
      title: "2027 春節燈花",
      venue: "横浜中華街全域・山下公園通り",
      date: "2/20（土）まで開催中",
      time: "",
      price: "見学無料",
      note: "中華街の通りを彩る春節の灯り。お正月の食べ歩きや初詣の帰りに",
      from: "2026-11-01", until: "2027-02-20"
    },
    {
      cat: "art", catLabel: "展覧会",
      title: "パンどろぼう展",
      venue: "横浜赤レンガ倉庫 1号館 2F",
      date: "1/11（月・祝）まで開催中",
      time: "10:30〜18:00（入場は17:30まで）",
      price: "当日 一般1,600円ほか（未就学児無料）",
      note: "人気絵本の原画や立体展示。1/2は休みで、3日から再開。会期はあと少し",
      from: "2027-01-03", until: "2027-01-11"
    }
  ],
  next: [
    { date: "1/10（日）", title: "2027 横浜消防出初式", venue: "横浜赤レンガ倉庫イベント広場・象の鼻パーク周辺" }
  ],
  news: []
};
