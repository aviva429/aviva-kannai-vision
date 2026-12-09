/* AVIVA KANNAI VISION エンタメトレンド
   映画・ドラマ・音楽・番組などのトレンドを、出典を書けば使えるデータ（Googleトレンド、公式発表の結果など）で紹介します。
   items：name（作品・番組・イベント名。個人名は入れない）/ value（棒の長さ用の数値）/ disp（表示する文字。例 "50万+"）/ sub（小さな補足）
   used：過去に使ったお題（重複防止用。ページには表示しない） */
window.KV_RANK = {
  updated: "2026-12-09",
  titleHead: "エンタメ", titleRed: "トレンド",
  subtitle: "いま話題の映画・ドラマ・音楽・番組をチェック！",
  highlight: [], hlLabel: "",
  topics: [
    {
      q: "今週の急上昇！ いま話題のエンタメは？",
      short: "今週の急上昇エンタメ", label: "Google検索で急上昇したエンタメのキーワード（日本・12/3〜12/9）", unit: " 検索",
      items: [
        { name: "映画『VIVANT』", sub: "12/4公開", value: 500000, disp: "50万+" },
        { name: "M-1グランプリ", sub: "決勝は12/20", value: 200000, disp: "20万+" },
        { name: "FNS歌謡祭", sub: "冬の音楽特番", value: 100000, disp: "10万+" }
      ],
      note: "ドラマから生まれた映画『VIVANT』が断トツの注目度！",
      source: "Google トレンド（https://www.google.com/trends）日本・過去7日間（2026年12月9日時点）"
    }
  ],
  used: ["今週の急上昇エンタメ"]
};
