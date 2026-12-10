/* AVIVA KANNAI VISION 軽量版（URL に ?lite=1 が付いているときだけ働く）
   ・下部テロップ：流さずに静止表示（1件ずつ、8秒ごとに文字だけ差し替え）
   ・天気の粒子演出（雨粒・雪・太陽の回転・雲のゆれ）：止めて静止表示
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
    'html.lite #ttrack span{flex:1 1 auto;min-width:0;padding:0 28px 0 28px;overflow:hidden;text-overflow:ellipsis}';
  document.head.appendChild(css);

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
