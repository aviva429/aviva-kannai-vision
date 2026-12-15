/* AVIVA KANNAI VISION 軽量版（URL に ?lite=1 が付いているときだけ働く）
   ・下部テロップ：帯1本を CSS の transform: translateX() で一定速度で流す（毎フレームのJavaScript処理なし）
     URL に &ticker=static を付けると静止表示（1件ずつ、8秒ごとに文字だけ差し替え）に切り替えられる
   ・天気の粒子演出（雨粒・雪・太陽の回転・雲のゆれ）：止めて静止表示
   ・ほかの動きは見た目を変えずに、レイアウト計算を使わない（GPUで処理できる）動かし方に置き換え
     （進行バー・棒グラフ。血液型占いとカウントダウンは各ページ内で対応）
   通常版（?lite=1 なし）では何もしない */
(function(){
  var LITE = /[?&]lite=1(&|$)/.test(location.search);
  window.KV_LITE = LITE;

  /* 分割レイアウト（基本の表示）：画面の下に文字放送の帯があるため、各コンテンツの下帯
     （黒いテロップ・赤い注意書き）を出さない。注意書き・出典・更新時刻は、白地に細い1行で残す。
     URL に full=1 を付けると、1画面で流していたときの下帯ありの表示に戻る（2026-12-15） */
  if (!/[?&]full=1(&|$)/.test(location.search)) {
    document.documentElement.classList.add('kvsplit');
    var sp = document.createElement('style');
    sp.textContent =
      'html.kvsplit #ticker{display:none!important}' +
      'html.kvsplit #footer{background:transparent!important;height:62px!important;flex:none;border-top:3px solid #E6E8EC;margin:0 56px}' +
      'html.kvsplit #footer p{color:#5A5F6C!important;font-size:30px!important;font-weight:700!important}' +
      'html.kvsplit #footer #upd,html.kvsplit #footer #no{right:0!important;color:#5A5F6C!important;opacity:1!important;font-size:28px!important}' +
      'html.night.kvsplit #footer{border-top-color:#2A2E3C}' +
      'html.night.kvsplit #footer p,html.night.kvsplit #footer #upd,html.night.kvsplit #footer #no{color:#AEB4C2!important}';
    document.head.appendChild(sp);
  }
  if (!LITE) return;
  document.documentElement.classList.add('lite');
  var css = document.createElement('style');
  css.textContent =
    '.spin,.bob,.drop,.flake{animation:none!important}' +
    'html.lite #ttrack:not(.kvscroll){width:100%;transform:none!important;will-change:auto!important}' +
    'html.lite #ttrack:not(.kvscroll) span{flex:1 1 auto;min-width:0;padding:0 28px 0 28px;overflow:hidden;text-overflow:ellipsis}' +
    /* ニュース・イベントの進行バー：幅ではなく拡大（GPU処理）で伸ばす。見た目は同じ */
    'html.lite #prog div{width:100%!important;transform-origin:0 50%;transform:scaleX(0);will-change:transform}' +
    /* ランキングの棒グラフ：幅ではなく横移動（GPU処理）で伸ばす。角丸・色は同じ */
    'html.lite .fill{width:100%!important;transform:translateX(-100%);transition:transform 1s cubic-bezier(.2,.8,.2,1) .15s!important;will-change:transform}';
  document.head.appendChild(css);

  /* 進行バーを dur ミリ秒で左から右へ伸ばす */
  window.KV_liteBar = function(bar, dur){
    bar.style.transition = 'none'; bar.style.transform = 'scaleX(0)'; void bar.offsetWidth;
    bar.style.transition = 'transform ' + dur + 'ms linear'; bar.style.transform = 'scaleX(1)';
  };
  /* 棒グラフを w（%）まで伸ばす */
  window.KV_liteFill = function(f, w){ f.style.transform = 'translateX(' + (w - 100) + '%)'; };

  /* テロップを流す（CSSアニメーション版）。毎フレームのJavaScript処理はなく、
     帯（同じ文を2回並べた1本）を translateX で一定速度（毎秒120px＝通常版と同じ速さ）で左へ動かし、
     1回分の長さだけ進んだら最初に戻ってくり返す（つなぎ目は見えない） */
  window.KV_cssTicker = function(tr, items){
    if (!tr) return;
    if (/[?&]ticker=static(&|$)/.test(location.search)) return window.KV_liteTicker(tr, items);
    if (!items || !items.length) items = ['AVIVA KANNAI VISION'];
    clearInterval(window.__kvTick);
    var one = items.map(function(s){ return '<span>' + s + '</span>'; }).join('');
    tr.classList.add('kvscroll');
    tr.innerHTML = one + one;
    var st = document.getElementById('kvTickCss');
    if (!st) { st = document.createElement('style'); st.id = 'kvTickCss'; document.head.appendChild(st); }
    var set = function(){
      var w = tr.scrollWidth / 2; if (!w) return;
      st.textContent = '@keyframes kvTick{from{transform:translateX(0)}to{transform:translateX(-' + w + 'px)}}' +
        'html.lite #ttrack.kvscroll{will-change:transform;animation:kvTick ' + (w / 120).toFixed(3) + 's linear infinite}';
    };
    set();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(set);   // 文字の読み込み後に長さを測り直す
  };

  /* テロップを静止表示にする。items は表示用HTMLの配列 */
  window.KV_liteTicker = function(tr, items){
    if (!tr) return;
    if (!items || !items.length) items = ['AVIVA KANNAI VISION'];
    clearInterval(window.__kvTick);
    var i = 0;
    var show = function(){ tr.innerHTML = '<span>' + items[i % items.length] + '</span>'; i++; };
    show();
    if (items.length > 1) window.__kvTick = setInterval(show, 8000);
  };
})();
