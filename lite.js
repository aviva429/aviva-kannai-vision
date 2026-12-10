/* AVIVA KANNAI VISION 軽量版（URL に ?lite=1 が付いているときだけ働く）
   ・下部テロップ：流さずに静止表示（1件ずつ、8秒ごとに文字だけ差し替え）
   ・天気の粒子演出（雨粒・雪・太陽の回転・雲のゆれ）：止めて静止表示
   ・ほかの動きは見た目を変えずに、レイアウト計算を使わない（GPUで処理できる）動かし方に置き換え
     （進行バー・棒グラフ。血液型占いとカウントダウンは各ページ内で対応）
   通常版（?lite=1 なし）では何もしない */
(function(){
  var LITE = /[?&]lite=1(&|$)/.test(location.search);
  window.KV_LITE = LITE;
  if (!LITE) return;
  document.documentElement.classList.add('lite');
  var css = document.createElement('style');
  css.textContent =
    '.spin,.bob,.drop,.flake{animation:none!important}' +
    'html.lite #ttrack{width:100%;transform:none!important;will-change:auto!important}' +
    'html.lite #ttrack span{flex:1 1 auto;min-width:0;padding:0 28px 0 28px;overflow:hidden;text-overflow:ellipsis}' +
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
