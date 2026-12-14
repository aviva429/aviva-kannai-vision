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

  時刻は上帯だけに表示します（まとめ再生・各番組・天気・フロア案内の時計は削除済み）。

■ 文字放送のお知らせ（番組表から自動）
  Googleスプレッドシート「関内ビジョン 番組表」の「文字放送」タブを書き換えるだけ。
  GitHub が15分おき（日本時間 7:00〜23:45）に読み込み、変わっていれば公開し直す（店頭の表示まで約30分以内）。
  ・ON／OFF が OFF の行、本文が空の行は流さない
  ・掲載開始・掲載終了を入れると、その期間だけ流す（日本時間の日付で切り替え。空欄はずっと）
  ・見出し・秒数が空欄なら config.js の heading・seconds を使う
  ・長すぎる本文などは preview.html の文字放送欄に警告が出る
  ・番組表に流すお知らせが1件もないとき・読み込めないときは config.js の items（予備）を流す
  仕組み：tools/update_ticker.py → split/ticker-data.js（.github/workflows/ticker.yml）
  手動ですぐ反映したいときは、GitHub の Actions →「文字放送の自動更新」→ Run workflow

■ 編集する場所（config.js）
  header.title        上帯の見出し（関内アビバビジョン）
  header.clock        上帯の時計  true＝右端に出す（初期値）／ false＝出さない
  ticker.heading      文字放送の赤い見出し（各お知らせの heading で個別に変更可）
  ticker.seconds      1件の表示秒数（各お知らせの seconds で個別に変更可）
  ticker.items        予備のお知らせ（番組表に流すものがないときだけ表示）
  公開後は約10分以内に表示中の画面へ反映されます（再読み込み不要）。

  上帯の時計は URL でも切り替えられます（config.js より優先）
    split/header.html?clock=1  … 時計あり
    split/header.html?clock=0  … 時計なし

■ 確認方法（preview.html）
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
