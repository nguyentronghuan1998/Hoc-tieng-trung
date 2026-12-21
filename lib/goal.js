/* Đóng băng chuỗi và mục tiêu hằng ngày, dùng chung cho phần Trung và phần Anh.
   Mỗi phần giữ số liệu trong S.days của mình (hanngu.v1, eng.v1):
   last, streak (đã có) và freeze (số lần đóng băng, tối đa 2), goal (lượt học mỗi ngày),
   done và doneDay (số lượt học hôm nay).
   Một "lượt học" là mỗi lần app ghi nhận việc học: ôn một thẻ, viết xong một chữ, làm xong một bài nghe...
   Nghỉ học một ngày mà còn lượt đóng băng thì chuỗi được giữ. Cứ đủ 7 ngày liên tiếp được thêm 1 lượt. */
(function(){
  var MAXF = 2, DEF_GOAL = 10, GOALS = [5, 10, 20, 40];
  function dnum(s){ var p = String(s).split('-'); return Date.UTC(+p[0], p[1] - 1, +p[2]) / 864e5 }
  function gap(a, b){ return Math.round(dnum(b) - dnum(a)) }
  function norm(d){
    if (typeof d.freeze !== 'number') d.freeze = 1; // ai cũng được tặng sẵn 1 lượt
    if (GOALS.indexOf(d.goal) < 0) d.goal = DEF_GOAL;
    if (typeof d.streak !== 'number') d.streak = 0;
    return d;
  }
  /* Gọi mỗi lần học. Trả về các sự kiện để báo cho người học. */
  function onStudy(d, t){
    norm(d); var ev = [];
    if (d.doneDay !== t) { d.doneDay = t; d.done = 0 }
    d.done++;
    if (d.done === d.goal) ev.push({ k: 'goal', n: d.goal });
    if (d.last !== t) {
      var g = d.last ? gap(d.last, t) : 0;
      if (g === 1) d.streak++;
      else if (g > 1 && d.streak > 0 && g - 1 <= d.freeze) { d.freeze -= g - 1; d.streak++; ev.push({ k: 'froze', n: g - 1, s: d.streak }) }
      else d.streak = 1;
      d.last = t;
      if (d.streak % 7 === 0 && d.freeze < MAXF) { d.freeze++; ev.push({ k: 'earn', s: d.streak }) }
    }
    return ev;
  }
  /* Chuỗi đang hiện: còn giữ được nếu số ngày nghỉ không quá số lượt đóng băng */
  function streak(d, t){
    norm(d); if (!d.last || !d.streak) return 0;
    var g = gap(d.last, t);
    return (g <= 1 || g - 1 <= d.freeze) ? d.streak : 0;
  }
  function doneToday(d, t){ return d.doneDay === t ? (d.done || 0) : 0 }

  function card(d, t){
    norm(d);
    var done = doneToday(d, t), pct = Math.min(100, Math.round(done / d.goal * 100)), s = streak(d, t);
    var g = d.last ? gap(d.last, t) : 0, held = s > 0 && g > 1;
    var flakes = ''; for (var i = 0; i < MAXF; i++) flakes += '<span class="fz' + (i < d.freeze ? ' on' : '') + '">🧊</span>';
    return '<section class="card goal" id="goalCard">' +
      '<div class="gr" style="--p:' + pct + '"><b>' + done + '</b><small>/' + d.goal + '</small></div>' +
      '<div><b>' + (done >= d.goal ? '🎯 Đã đạt mục tiêu hôm nay!' : '🎯 Mục tiêu hôm nay: ' + d.goal + ' lượt học') + '</b>' +
      '<p class="sub" style="margin:2px 0 8px">' + (done >= d.goal ? 'Học thêm vẫn được tính vào chuỗi và thẻ nhớ.' : 'Còn ' + (d.goal - done) + ' lượt. Mỗi thẻ ôn, mỗi chữ viết, mỗi bài nghe là một lượt.') + '</p>' +
      '<div class="gl"><span title="Đóng băng chuỗi">' + flakes + ' ' + d.freeze + '/' + MAXF + ' đóng băng chuỗi</span>' +
      '<label>Mục tiêu <select data-goal>' + GOALS.map(function(n){ return '<option value="' + n + '"' + (n === d.goal ? ' selected' : '') + '>' + n + ' lượt/ngày</option>' }).join('') + '</select></label></div>' +
      '<p class="sub" style="margin:6px 0 0;font-size:14px">' + (held ? '🧊 Chuỗi ' + s + ' ngày đang được giữ. Học hôm nay để dùng ' + (g - 1) + ' lượt đóng băng và nối tiếp chuỗi.' :
        'Nghỉ một ngày mà còn lượt đóng băng thì chuỗi vẫn giữ. Cứ 7 ngày liên tiếp được thêm 1 lượt, giữ tối đa ' + MAXF + '.') + '</p>' +
      '</div></section>';
  }
  function bind(root, d, after){
    var sel = root.querySelector('#goalCard [data-goal]'); if (!sel) return;
    sel.onchange = function(){ var n = +sel.value; if (GOALS.indexOf(n) >= 0) { d.goal = n; after && after() } };
  }
  function toast(msg){
    var t = document.querySelector('.pwa-toast');
    if (!t) { t = document.createElement('div'); t.className = 'pwa-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t) }
    t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function(){ t.hidden = true }, 5000);
  }
  function announce(ev){
    if (!ev || !ev.length) return;
    var m = [];
    ev.forEach(function(e){
      if (e.k === 'froze') m.push('🧊 Đã dùng ' + e.n + ' lượt đóng băng, chuỗi của bạn vẫn còn: ' + e.s + ' ngày.');
      if (e.k === 'earn') m.push('🔥 ' + e.s + ' ngày liên tiếp! Bạn được thêm 1 lượt đóng băng chuỗi.');
      if (e.k === 'goal') m.push('🎯 Đạt mục tiêu hôm nay: ' + e.n + ' lượt học!');
    });
    toast(m.join(' '));
    if (ev.some(function(e){ return e.k !== 'froze' })) try { window.funConfetti && window.funConfetti() } catch (e) {}
  }

  var css = document.createElement('style');
  css.textContent = '.goal{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:center;margin-top:16px}' +
    '.gr{--c:var(--jade);width:84px;height:84px;border-radius:50%;display:grid;place-content:center;text-align:center;line-height:1;background:conic-gradient(var(--c) calc(var(--p)*1%),var(--line) 0);position:relative}' +
    '.gr::before{content:"";position:absolute;inset:9px;border-radius:50%;background:var(--paper)}.gr b,.gr small{position:relative}.gr b{font-size:24px}.gr small{color:var(--mute)}' +
    '.gl{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;font-size:14px}.gl select{font:inherit;padding:4px 8px;border-radius:10px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);margin-left:4px}' +
    '.fz{filter:grayscale(1);opacity:.35}.fz.on{filter:none;opacity:1}';
  (document.head || document.documentElement).appendChild(css);

  window.Goal = { onStudy: onStudy, streak: streak, doneToday: doneToday, card: card, bind: bind, announce: announce, GOALS: GOALS, MAXF: MAXF };
})();
