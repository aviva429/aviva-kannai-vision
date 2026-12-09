/* AVIVA KANNAI VISION エンタメトレンド
   映画・ドラマ・音楽・番組などのトレンドを、出典を書けば使えるデータ（Googleトレンド、公式発表の結果など）で紹介します。
   items：name（作品・番組・イベント名。個人名は入れない）/ value（棒の長さ用の数値）/ disp（表示する文字。例 "50万+"）/ sub（小さな補足）
   used：過去に使ったお題（重複防止用。ページには表示しない） */
window.KV_RANK = {
  updated: "2026-12-10",
  titleHead: "エンタメ", titleRed: "トレンド",
  subtitle: "いま話題の映画・ドラマ・音楽・番組をチェック！",
  highlight: [], hlLabel: "",
  topics: [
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
      note: "1位は『VIVANT』！サスペンス系の作品が上位に並びました",
      source: "Google「2026年 Google 検索ランキング」ドラマ部門（2026年12月9日発表）"
    },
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
      note: "1位は『映画ちいかわ』！人気シリーズの続編も上位に",
      source: "Google「2026年 Google 検索ランキング」映画部門（2026年12月9日発表）"
    },
    {
      q: "今年いちばん検索！ アニメは？",
      short: "2026年 検索ランキング アニメ", label: "2026年にGoogle検索で急上昇したアニメ（日本）", unit: "",
      items: [
        { name: "ヤニねこ", value: 5, disp: "年間1位" },
        { name: "日本三國", value: 4, disp: "年間2位" },
        { name: "名探偵プリキュア！", value: 3, disp: "年間3位" },
        { name: "天幕のジャードゥーガル", value: 2, disp: "年間4位" },
        { name: "黄泉のツガイ", value: 1, disp: "年間5位" }
      ],
      note: "1位は『ヤニねこ』！『名探偵プリキュア！』も3位に",
      source: "Google「2026年 Google 検索ランキング」アニメ部門（2026年12月9日発表）"
    }
  ],
  used: ["今週の急上昇エンタメ", "2026年 検索ランキング ドラマ", "2026年 検索ランキング 映画", "2026年 検索ランキング アニメ"]
};
