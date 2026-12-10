/* 見出しの改行を左右そろえる（text-wrap:balance の代わり）
   店頭の機器（BrightSign・Chrome 87）は text-wrap:balance に対応しておらず、
   「横浜赤レン／ガ倉庫」のように最後の行に1〜2文字だけ残る改行になるため、
   対応していないブラウザでだけ、行数を変えずに一番狭い幅を探して改行をそろえる。 */
(function(){
  if (window.CSS && CSS.supports && CSS.supports('text-wrap','balance')) return;
  var SEL = '#q, #ctitle, [data-balance]';
  function lines(el){ var lh = parseFloat(getComputedStyle(el).lineHeight) || 1; return Math.round(el.offsetHeight / lh); }
  function balance(el){
    el.style.maxWidth = '';
    if (el.querySelector('br')) return;   // 改行位置を決めてある見出しはそのまま
    var full = el.offsetWidth;
    if (!full) return;
    var n = lines(el);
    if (n < 2) return;
    var lo = full / n * 0.9, hi = full;
    for (var i = 0; i < 12; i++){
      var mid = (lo + hi) / 2;
      el.style.maxWidth = mid + 'px';
      if (lines(el) > n) lo = mid; else hi = mid;
    }
    el.style.maxWidth = Math.ceil(hi + 1) + 'px';
  }
  var busy = false, queued = false;
  function run(){
    queued = false; busy = true;
    var els = document.querySelectorAll(SEL);
    for (var i = 0; i < els.length; i++) { try { balance(els[i]); } catch (e) {} }
    setTimeout(function(){ busy = false; }, 0);
  }
  function later(){ if (busy || queued) return; queued = true; requestAnimationFrame(run); }
  function start(){
    new MutationObserver(later).observe(document.body, {childList:true, subtree:true, characterData:true});
    later();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
