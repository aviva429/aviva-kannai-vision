AVIVA KANNAI VISION まとめ再生（静的ホスティング版）

■ 使い方
このフォルダの中身を、フォルダ構成のまま Web サーバー（GitHub Pages・Cloudflare Pages・Netlify・社内サーバーなど）に置き、
index.html の URL を SPG に登録してください。開くだけで自動再生・ループします（約5分で一巡）。
ログイン・Claude は不要です。別ページの iframe 内でも動きます。

■ 軽量版（動きが重い機器向け）
index.html?lite=1 を SPG に登録すると軽量版で再生します。番組の順番・表示秒数・データの自動更新は同じです。
・番組の切り替えは0.4秒のフェードだけ（ロゴ・アビわん・円・粒子の演出なし）。切り替え前に前の番組の動きを止めます
・下部テロップは流さず静止表示（8秒ごとに文字だけ差し替え）、天気マークの雨粒・雪などの動きもなし
・番組ページ（HTML）や画像はブラウザのキャッシュを使い（番組ページは1時間ごとに読み直す）、data.js は毎回読み直すので、データの更新は次の巡回、血液型占いなどページ自体の更新も1時間以内に反映されます
共通処理は lite.js にあります。

■ フォルダ構成
index.html        … 再生プレーヤー（番組の順番・切替演出・時計・夜モード）
playlist.js       … 番組の順番と表示秒数（時間帯ごと）
fonts.css, fonts/ … 同梱フォント（Noto Sans JP / Montserrat）
logo.png, abiwan.png
p/weather/  天気予報      … data.js を差し替えると内容が変わる
p/news/     ニュース      … data.js
p/events/   週末イベント  … data.js
p/ent/      エンタメトレンド … data.js
p/kana/     神奈川ランキング … data.js
p/blood/    血液型占い    … index.html 内の機種・日別設定（2027/4/30まで入力済み）
p/countdown/ 新台カウントダウン（playlist.js で on:false＝今は流れない）

■ 内容の更新
各番組の内容は p/<番組>/data.js だけで決まります。ファイルを差し替えれば次の巡回から反映されます。
