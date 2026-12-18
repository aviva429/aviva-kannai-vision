/* AVIVA KANNAI VISION 暦のひとこと（2026-12-18〜）
   日付表示の横に「冬至まで あと4日」「きょうは お正月」のように、次の季節の行事までの日数を出すための共通データ。
   毎年同じ日の行事は FIXED、年で日が変わる行事（冬至・春分・成人の日など）は VAR に日本時間の日付で入れる。
   使い方：KV_KOYOMI.next() → {name:'冬至', days:4}（days=0 はその日）。45日より先しかないときは null */
(function(){
  var FIXED = [
    ['01-01','お正月'], ['01-07','七草'], ['02-14','バレンタインデー'], ['03-03','ひなまつり'], ['03-14','ホワイトデー'],
    ['05-05','こどもの日'], ['07-07','七夕'], ['08-13','お盆'], ['10-31','ハロウィン'], ['11-23','勤労感謝の日'],
    ['12-25','クリスマス'], ['12-31','大みそか']
  ];
  var VAR = {
    '2026-12-22':'冬至',
    '2027-01-11':'成人の日', '2027-02-03':'節分', '2027-03-21':'春分の日', '2027-05-09':'母の日', '2027-06-20':'父の日',
    '2027-07-19':'海の日', '2027-09-20':'敬老の日', '2027-09-23':'秋分の日', '2027-12-22':'冬至',
    '2028-01-10':'成人の日', '2028-02-03':'節分', '2028-03-20':'春分の日', '2028-05-14':'母の日', '2028-06-18':'父の日',
    '2028-07-17':'海の日', '2028-09-18':'敬老の日', '2028-09-22':'秋分の日', '2028-12-21':'冬至'
  };
  function jstYMD(){ var j = new Date(Date.now() + 9*3600e3); return [j.getUTCFullYear(), j.getUTCMonth()+1, j.getUTCDate()]; }
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  window.KV_KOYOMI = {
    next: function(limit){
      var t = jstYMD(), base = Date.UTC(t[0], t[1]-1, t[2]), best = null;
      function add(iso, name){
        var p = iso.split('-').map(Number), d = Math.round((Date.UTC(p[0], p[1]-1, p[2]) - base) / 864e5);
        if (d >= 0 && d <= (limit || 45) && (!best || d < best.days)) best = { name: name, days: d };
      }
      [t[0], t[0]+1].forEach(function(y){ FIXED.forEach(function(f){ add(y + '-' + f[0], f[1]); }); });
      Object.keys(VAR).forEach(function(k){ add(k, VAR[k]); });
      return best;
    },
    /* 表示用の文：「冬至まで あと4日」「あすは クリスマス」「きょうは お正月」 */
    text: function(limit){
      var n = this.next(limit); if (!n) return '';
      return n.days === 0 ? 'きょうは<b>' + n.name + '</b>' : n.days === 1 ? 'あすは<b>' + n.name + '</b>' : n.name + 'まで<b>あと' + n.days + '日</b>';
    },
    pad: pad
  };
})();
