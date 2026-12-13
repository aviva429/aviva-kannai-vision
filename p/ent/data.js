/* AVIVA KANNAI VISION エンタメトレンド
   映画・ドラマ・音楽・番組などのトレンドを、出典を書けば使えるデータ（Googleトレンド、公式発表の結果など）で紹介します。
   items：name（作品・番組・イベント名。個人名は入れない）/ value（棒の長さ用の数値）/ disp（表示する文字。例 "50万+"）/ sub（小さな補足）
   used：過去に使ったお題（重複防止用。ページには表示しない） */
window.KV_RANK = {
  updated: "2026-12-14",
  titleHead: "エンタメ", titleRed: "トレンド",
  subtitle: "いま話題の映画・ドラマ・音楽・番組をチェック！",
  highlight: [], hlLabel: "",
  topics: [
    {
      q: "今年の歌詞検索！ 1位の曲は？",
      short: "2026年 検索ランキング 歌詞", label: "2026年にGoogle検索で急上昇した歌詞（楽曲名・日本）", unit: "",
      items: [
        { name: "好きすぎて滅！", value: 5, disp: "年間1位" },
        { name: "lulu.", value: 4, disp: "年間2位" },
        { name: "夜の踊り子", value: 3, disp: "年間3位" },
        { name: "結び", value: 2, disp: "年間4位" },
        { name: "爆裂愛してる", value: 1, disp: "年間5位" }
      ],
      note: "1位は『好きすぎて滅！』！ダンス部門でも上位の曲が並びました",
      source: "Google「2026年 Google 検索ランキング」歌詞部門（2026年12月9日発表）"
    },
    {
      q: "今年いちばん検索！ ゲームは？",
      short: "2026年 検索ランキング ゲーム", label: "2026年にGoogle検索で急上昇したゲーム（日本）", unit: "",
      items: [
        { name: "ぽこ あ ポケモン", value: 5, disp: "年間1位" },
        { name: "Pokémon Champions", value: 4, disp: "年間2位" },
        { name: "NTE: Neverness to Everness", value: 3, disp: "年間3位" },
        { name: "アークナイツ：エンドフィールド", value: 2, disp: "年間4位" },
        { name: "モンスターハンターアウトランダーズ", value: 1, disp: "年間5位" }
      ],
      note: "1位は『ぽこ あ ポケモン』！総合ランキングでも7位に入りました",
      source: "Google「2026年 Google 検索ランキング」ゲーム部門（2026年12月9日発表）"
    }
  ],
  used: ["今週の急上昇エンタメ", "2026年 検索ランキング ドラマ", "2026年 検索ランキング 映画", "2026年 検索ランキング アニメ", "2026年 検索ランキング 歌詞", "2026年 検索ランキング ゲーム"]
};
