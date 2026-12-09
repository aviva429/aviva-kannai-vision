AVIVA KANNAI VISION まとめ再生（静的ホスティング版）

■ 使い方
このフォルダの中身を、フォルダ構成のまま Web サーバー（GitHub Pages・Cloudflare Pages・Netlify・社内サーバーなど）に置き、
index.html の URL を SPG に登録してください。開くだけで自動再生・ループします（約5分で一巡）。
ログイン・Claude は不要です。別ページの iframe 内でも動きます。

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
