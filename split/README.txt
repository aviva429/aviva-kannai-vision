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
  右上       p/weather/mini.html                 640×360   (1280, 180)  ← 2026-12-15 から右上枠専用版
  右下       floor/mini.html                     640×360   (1280, 540)  ← 2026-12-15 から右下枠専用版
  文字放送   split/ticker.html                   1920×180  (0, 900)
  どのページも枠の大きさに合わせて比率を保って拡大縮小します。

  右上・右下は枠専用の版（大きな文字）。1920×1080 版を縮めると文字が読めないため。
  メインの各コンテンツは、下の文字放送と重ならないよう下帯（テロップ・赤い注意書き）を出さない。
  注意書き・出典・更新時刻は白地の細い1行で残す。URL に full=1 を付けると下帯ありの1画面用表示に戻る。
  枠と枠の境目には、右上・右下の版の左端と上下に黒い区切り線が入る（枠の幅が1000px未満のときだけ。
  メイン枠など大きい枠に登録したときは自動で消える。URL に frame=1 / frame=0 で固定も可）。

  時刻は上帯だけに表示します（まとめ再生・各番組・天気・フロア案内の時計は削除済み）。

■ 取材告知（640×720・独立ページ。2026-12-16〜）
  取材の日の朝、SPG のスケジュールで右側（右上＋右下をまとめた 640×720）をこのページに切り替える
    取材告知   p/shuzai/side.html                  640×720   (1280, 180)
  ・番組表「取材告知」タブに入れた、その日の取材を大きく告知（表示する時間帯は SPG のスケジュールで決める）
    画像あり → 画像中心／画像なし → 文字中心。同じ日に2件以上なら12秒ごとに交互
  ・アビわんが18秒に1回、右下から出てきてひとこと（取材＝本日開催だワン！／新台・最新台＝本日登場だワン！／その他＝チェックしてワン！）を言って戻る
  ・その日の取材がないときは AVIVA ロゴの待機画面
  ・画像は p/shuzai/img/ に置き、ファイル名を番組表の「画像」に入れる。「、」か改行で区切って複数入れると8秒ごとに順番に切り替え
  ・番組表の「ラベル」で赤い列の白い文字枠（取材・最新台など）を変えられる（空欄は「取材」）
    縦長の画像（ナインピースの告知画像 720×1280 など）は自動で「縦長用」の画面になる（画像を高さいっぱいに右へ、左の赤い列に本日・日付・取材名）
    置いてある画像：ninepiece_20261201_kannai.jpg ほか6店（12/1分。三春町・ANNEX&SQUARE・湘南台・海老名・上大岡・鶴見）
  ・番組表は文字放送と一緒に15分おきに自動で読み込み（tools/update_shuzai.py → p/shuzai/data.js）。ページは5分ごとに読み直す
  ・確認用：side.html?demo=1（文字中心）／?demo=img（画像中心）／?demo=tall（縦長画像）／?demo=multi（画像を複数切り替え）／?demo=2（2件交互）／?at=2026-12-26（その日として表示）

■ 文字放送のお知らせ（番組表から自動）
  Googleスプレッドシート「関内ビジョン 番組表」の「文字放送」タブを書き換えるだけ。
  GitHub が15分おき（日本時間 7:00〜23:45）に読み込み、変わっていれば公開し直す（店頭の表示まで約30分以内）。
  ・ON／OFF が OFF の行、本文が空の行は流さない
  ・掲載開始・掲載終了を入れると、その期間だけ流す（日本時間の日付で切り替え。空欄はずっと）
  ・お知らせは右から左へ流れ続ける（2026-12-15 から。番組表の「秒数」は使わない）。左の赤い見出しは、流れてきたお知らせの見出しに切り替わる
  ・見出しが空欄なら config.js の heading を使う。流れる速さは config.js の speed
  ・番組表に流すお知らせが1件もないとき・読み込めないときは config.js の items（予備）を流す
  仕組み：tools/update_ticker.py → split/ticker-data.js（.github/workflows/ticker.yml）
  手動ですぐ反映したいときは、GitHub の Actions →「文字放送の自動更新」→ Run workflow

■ 編集する場所（config.js）
  header.title        上帯の見出し（関内アビバビジョン）
  header.clock        上帯の時計  true＝右端に出す（初期値）／ false＝出さない
  ticker.heading      文字放送の赤い見出し（各お知らせの heading で個別に変更可）
  ticker.speed        文字放送の流れる速さ（1秒あたりのpx。初期値200）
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
