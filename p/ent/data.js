/* AVIVA KANNAI VISION エンタメトレンド
   映画・ドラマ・音楽・番組などのトレンドを、出典を書けば使えるデータ（Googleトレンド、公式発表の結果など）で紹介します。
   items：name（作品・番組・イベント名。個人名は入れない）/ value（棒の長さ用の数値）/ disp（表示する文字。例 "50万+"）/ sub（小さな補足）
   used：過去に使ったお題（重複防止用。ページには表示しない） */
window.KV_RANK = {
  updated: "2026-12-17",
  titleHead: "エンタメ", titleRed: "トレンド",
  subtitle: "いま話題の映画・ドラマ・音楽・番組をチェック！",
  highlight: [], hlLabel: "",
  topics: [
    {
      q: "今年いちばん検索！ 映画は？",
      short: "2026年 検索ランキング 映画", label: "2026年にGoogle検索で急上昇した映画（日本）", unit: "",
      items: [
        { name: "映画ちいかわ 人魚の島のひみつ", value: 5, disp: "年間1位" },
        { name: "トイ・ストーリー5", value: 4, disp: "年間2位" },
        { name: "超かぐや姫！", value: 3, disp: "年間3位" },
        { name: "プラダを着た悪魔2", value: 2, disp: "年間4位" },
        { name: "Michael/マイケル", value: 1, disp: "年間5位" }
      ],
      note: "1位は『映画ちいかわ』！邦画も洋画も話題作がそろいました",
      source: "Google「2026年 Google 検索ランキング」映画部門（2026年12月9日発表）"
    },
    {
      q: "今年いちばん検索！ ドラマは？",
      short: "2026年 検索ランキング ドラマ", label: "2026年にGoogle検索で急上昇したドラマ（日本）", unit: "",
      items: [
        { name: "VIVANT", value: 5, disp: "年間1位" },
        { name: "Tシャツが乾くまで", value: 4, disp: "年間2位" },
        { name: "九条の大罪", value: 3, disp: "年間3位" },
        { name: "リブート", value: 2, disp: "年間4位" },
        { name: "ガス人間", value: 1, disp: "年間5位" }
      ],
      note: "1位は『VIVANT』！今年いちばん検索されたドラマです",
      source: "Google「2026年 Google 検索ランキング」ドラマ部門（2026年12月9日発表）"
    }
  ],
  used: ["今週の急上昇エンタメ", "2026年 検索ランキング ドラマ", "2026年 検索ランキング 映画", "2026年 検索ランキング アニメ", "2026年 検索ランキング 歌詞", "2026年 検索ランキング ゲーム"]
};
