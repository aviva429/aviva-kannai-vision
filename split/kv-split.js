/* 関内ビジョン 分割レイアウト 共通処理（上帯・文字放送で使用）
   店頭機器（BrightSign LS445・Chrome 87相当）でも動くよう、古めの書き方にしています */
(function(){
  var KV = window.KV = window.KV || {};

  /* URL の ?name=値 を読む */
  KV.param = function(name){
    var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(location.search);
    return m ? decodeURIComponent(m[1]) : null;
  };

  /* 日本時間の「今」（端末の時刻設定・タイムゾーンに左右されない） */
  KV.jst = function(){
    var d = new Date(Date.now() + 9 * 3600000);
    return { y: d.getUTCFullYear(), mo: d.getUTCMonth() + 1, d: d.getUTCDate(),
             w: d.getUTCDay(), h: d.getUTCHours(), mi: d.getUTCMinutes(), s: d.getUTCSeconds() };
  };

  /* 決まった大きさ（w×h）の画面を、窓（SPGの枠）いっぱいに比率を保って拡大縮小する */
  KV.fit = function(el, w, h){
    function f(){
      var k = Math.min(window.innerWidth / w, window.innerHeight / h);
      var x = (window.innerWidth - w * k) / 2, y = (window.innerHeight - h * k) / 2;
      el.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + k + ')';
    }
    window.addEventListener('resize', f); f();
  };

  /* 設定ファイル（config.js）を読み直す。公開後の編集を再読み込みなしで反映するため */
  KV.reloadConfig = function(done, file){
    var s = document.createElement('script');
    s.src = (file || 'config.js') + '?t=' + Date.now();
    s.onload = function(){ s.parentNode.removeChild(s); if (done) done(window.KV_SPLIT); };
    s.onerror = function(){ s.parentNode.removeChild(s); };   // 読めなければ今の設定のまま
    document.head.appendChild(s);
  };
  KV.watchConfig = function(done, minutes){
    setInterval(function(){ KV.reloadConfig(done); }, (minutes || 10) * 60000);
  };
  /* 日本時間の今日（YYYY-MM-DD） */
  KV.today = function(){ var j = KV.jst(); return j.y + '-' + (j.mo < 10 ? '0' : '') + j.mo + '-' + (j.d < 10 ? '0' : '') + j.d; };

  /* 文字のエスケープ */
  KV.esc = function(s){
    return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){
      return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c];
    });
  };
})();
