関内ビジョン 分割レイアウト（上帯・文字放送）

■ 置き場所
リポジトリ aviva-kannai-vision の split フォルダ（GitHub Pages で公開済み）。
  公開URL（GitHub Pages）
  上帯       https://aviva429.github.io/aviva-kannai-vision/split/header.html
  文字放送   https://aviva429.github.io/aviva-kannai-vision/split/ticker.html
  プレビュー https://aviva429.github.io/aviva-kannai-vision/split/preview.html （確認用。SPGには登録しない）

■ SPG への登録（5枠）
  上帯       split/header.html                   1920×180  (0, 0)
  メイン     index.html?lite=1                   1280×720  (0, 180)
  右上       p/weather/index.html?lite=1         640×360   (1280, 180)
  右下       floor/index.html                    640×360   (1280, 540)
  文字放送   split/ticker.html                   1920×180  (0, 900)
  どのページも枠の大きさに合わせて比率を保って拡大縮小します。

  時刻を上帯に集約するとき（既存画面の時計を消す）
  上帯       split/header.html?clock=1           （または config.js の clock を true に）
  メイン     index.html?lite=1&noclock=1
  右上       p/weather/index.html?lite=1&noclock=1
  右下       floor/index.html?noclock=1
  ※ noclock=1 は分割表示のときだけ付けます。まとめ再生を全画面で流すときは付けません（時計が出たまま）

■ 編集する場所（config.js だけ）
  header.title        上帯の見出し（関内ビジョン）
  header.clock        上帯の時計  false＝出さない（初期値）／ true＝右端に出す
  ticker.heading      文字放送の赤い見出し（各お知らせの heading で個別に変更可）
  ticker.seconds      1件の表示秒数（各お知らせの seconds で個別に変更可）
  ticker.items        お知らせの本文。上から順にくり返し表示
  公開後は約10分以内に表示中の画面へ反映されます（再読み込み不要）。

  上帯の時計は URL でも切り替えられます（config.js より優先）
    split/header.html?clock=1  … 時計あり
    split/header.html?clock=0  … 時計なし

■ 確認方法（preview.html）
  ・時計の表示：「既存画面の時計（初期値）」「上帯に集約」「両方（比較用）」を切り替え
    「上帯に集約」では、既存ページを上の noclock=1 付きURLで開きます（SPG登録と同じ表示）
  ・文字放送：前へ／次へで切り替え。お知らせごとに文字サイズと「1行に収まるか」を一覧表示
    ✕ が出たら文を短くしてください（56px 未満まで縮めないと入らない状態）
  ・寸法：「枠と寸法を表示」で各枠のサイズ・位置・16:9 を表示

■ 文字を増やしたとき（フォント）
  店頭機器で文字が崩れないよう、使う文字だけのフォント（fonts/kvs-noto-*）を同梱しています。
  GitHub で config.js を保存すると、新しい文字を含むフォントが自動で作り直され、数分で公開されます
  （.github/workflows/build-fonts.yml。手元では python3 split/build_fonts.py）。

■ ファイル
  header.html  上帯        ticker.html  文字放送      preview.html  全体プレビュー
  config.js    設定        kv-split.js  共通処理      fonts.css / fonts/  同梱フォント
  img/         AVIVAロゴ（白・PS表記なし）、アビわん    build_fonts.py  フォント更新用
