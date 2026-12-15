/* AVIVA KANNAI VISION 単体再生用のオープニング（メイン枠 1280×720 の各コンテンツ共通・2026-12-16）
   まとめ再生の切り替え演出（赤い斜めパネル＋ロゴ＋「タイトル」＋アビわん）と同じデザインを、約3秒で見せる。
   ・まとめ再生から呼ばれたとき（URL に once=1）は出さない（切り替え演出と二重にならないように）
   ・URL に noopen=1 を付けても出さない
   ※このファイルを直したら、各 main.html の読み込み（opening.js?v=日付）の v を変える（店頭機器・ブラウザが古いファイルを使い続けないように）
   data-big="1" を付けると、大きい枠（幅1000px以上）で単体再生したときだけ出す
   使い方：各ページの #stage の後ろ、ページのスクリプトより前に
     <script src="../../opening.js?v=日付" data-title="ニュース" data-en="NEWS" data-color="#1F4E9C"></script>
   ページ側は window.KV_OPEN_DELAY（ミリ秒）だけ本編の開始を遅らせる（オープニングの下で本編が進まないように）
   動きは transform / opacity と clip なしの単純なものだけ（店頭機器 BrightSign・Chrome 87相当で軽く動くように） */
(function(){
  var me = document.currentScript || {};
  var ds = me.dataset || {};
  var skip = /[?&](once|noopen)=1(&|$)/.test(location.search);
  /* data-big="1"：右上・右下の小さい枠（幅1000px未満）では出さず、メイン枠など大きく出したときだけ出す（天気など） */
  if (ds.big && (document.documentElement.clientWidth || innerWidth) < 1000) skip = true;
  window.KV_OPEN_DELAY = skip ? 0 : 2550;
  /* まとめ再生から呼ばれたとき：切り替え画面（hold ミリ秒）が消えるまで本編を始めない */
  var hm = location.search.match(/[?&]hold=(\d+)/);
  if (/[?&]once=1(&|$)/.test(location.search) && hm) window.KV_OPEN_DELAY = +hm[1];
  if (skip) return;
  var stage = document.getElementById('stage');
  if (!stage || !stage.animate) { window.KV_OPEN_DELAY = 0; return; }
  var base = (me.src || '').replace(/opening\.js.*$/, '');   /* このファイルの場所（ロゴ・アビわんの画像を同じ場所から読む） */
  var color = ds.color || '#E60012', title = ds.title || '', en = ds.en || '';

  var css = document.createElement('style');
  css.textContent =
    '#kvop{position:absolute;inset:0;z-index:100;overflow:hidden;pointer-events:none}' +
    '#kvop .pn{position:absolute;top:-140px;height:1000px;width:1800px;left:0;background:linear-gradient(115deg,#E60012 0%,#C4000F 100%);transform:translateX(1740px) skewX(-14deg)}' +
    '#kvop .pn::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 80px,rgba(255,255,255,.05) 80px 83px)}' +
    '#kvop .bd{position:absolute;left:0;right:340px;top:150px;display:flex;flex-direction:column;align-items:center;gap:14px;opacity:0;color:#fff}' +
    '#kvop .bd img{width:370px;filter:brightness(0) invert(1) drop-shadow(0 8px 20px rgba(0,0,0,.25))}' +
    '#kvop .kvt{font:900 30px/1 Montserrat,sans-serif;letter-spacing:13px;margin-left:13px}' +
    '#kvop .nx{position:absolute;left:24px;right:340px;top:370px;display:flex;flex-direction:column;align-items:center;gap:12px;opacity:0;color:#fff}' +
    '#kvop .lb{font:900 24px/1 Montserrat,sans-serif;letter-spacing:4px}' +
    '#kvop .lb i{font-style:normal;display:inline-block;background:#fff;color:' + color + ';padding:7px 16px;border-radius:999px;letter-spacing:3px}' +
    '#kvop .ti{font-family:"KV Noto","Noto Sans JP",sans-serif;font-weight:900;line-height:1.1;letter-spacing:3px;white-space:nowrap;text-shadow:0 6px 0 rgba(0,0,0,.18)}' +
    '#kvop .ab{position:absolute;width:346px;height:460px;left:890px;top:280px;opacity:0;transform-origin:50% 100%}' +
    '#kvop .ab img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 14px 20px rgba(0,0,0,.35))}';
  document.head.appendChild(css);

  var L = title.length, fs = L > 9 ? 72 : L > 6 ? 86 : 100;
  var op = document.createElement('div'); op.id = 'kvop';
  /* 1280×720 で作ってあるので、ほかの大きさのページ（640×360 など）では縮めて重ねる */
  var sc = (stage.clientWidth || 1280) / 1280;
  if (Math.abs(sc - 1) > .01) op.style.cssText = 'right:auto;bottom:auto;width:1280px;height:720px;transform-origin:0 0;transform:scale(' + sc + ')';
  op.innerHTML = '<div class="pn"></div>' +
    '<div class="bd"><img src="' + base + 'logo.png" alt="AVIVA"><div class="kvt">KANNAI VISION</div></div>' +
    '<div class="nx"><div class="lb"><i>' + (en || 'AVIVA') + '</i></div><div class="ti" style="font-size:' + fs + 'px">' + title.replace(/[&<>]/g, '') + '</div></div>' +
    '<div class="ab"><img src="' + base + 'abiwan.png" alt=""></div>';
  stage.appendChild(op);

  var q = function(s){ return op.querySelector(s); };
  var A = function(el, kf, o){ var a = el.animate(kf, Object.assign({ fill: 'forwards' }, o)); return a; };
  var INOUT = 'cubic-bezier(.7,0,.3,1)', BACK = 'cubic-bezier(.3,1.6,.5,1)', OUT = 'cubic-bezier(.2,.8,.2,1)';
  var pn = q('.pn'), bd = q('.bd'), nx = q('.nx'), ab = q('.ab');

  /* 0.0秒 赤いパネルが右から走り込む（最初から画面を覆っておき、本編が一瞬見えないようにする） */
  pn.style.transform = 'translateX(-260px) skewX(-14deg)';
  A(bd, [{ opacity: 0, transform: 'scale(.7)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 420, delay: 150, easing: BACK });
  A(nx, [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 300, easing: OUT });
  A(ab, [{ opacity: 0, transform: 'translateY(470px) rotate(8deg)' }, { opacity: 1, transform: 'translateY(0) rotate(-3deg)' }], { duration: 650, delay: 250, easing: BACK });
  /* 1.8秒 アビわんが画面の上へ飛んでいき、文字が消える
     2.4秒 アビわんが画面の外に出きってから、パネルが左へ抜けて本編へ（アビわんが途中で消えないように） */
  setTimeout(function(){
    A(ab, [{ transform: 'translateY(0) rotate(-3deg)', opacity: 1 }, { transform: 'translate(-220px,-860px) rotate(-22deg)', opacity: 1 }], { duration: 560, easing: 'cubic-bezier(.5,0,.8,.4)' });
    A(bd, [{ opacity: 1 }, { opacity: 0, transform: 'scale(1.1)' }], { duration: 260 });
    A(nx, [{ opacity: 1 }, { opacity: 0 }], { duration: 220 });
    setTimeout(function(){
      ab.style.visibility = 'hidden';
      var a = A(pn, [{ transform: 'translateX(-260px) skewX(-14deg)' }, { transform: 'translateX(-2140px) skewX(-14deg)' }], { duration: 520, easing: INOUT });
      a.onfinish = function(){ if (op.parentNode) op.parentNode.removeChild(op); };
    }, 620);
  }, 1800);
})();
