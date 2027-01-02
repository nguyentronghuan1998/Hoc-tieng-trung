/* Nhiệm vụ ngày, nhiệm vụ tuần và huy hiệu, dùng chung cho phần Trung và phần Anh, chạy hoàn toàn trên máy.
   - Mỗi ngày 3 nhiệm vụ: luôn có "Đạt mục tiêu ngày", cộng 2 nhiệm vụ đổi theo ngày (ôn thẻ, học từ mới, lưu từ...).
   - Mỗi tuần (thứ Hai đến Chủ nhật) 4 nhiệm vụ lớn hơn.
   - Huy hiệu giữ mãi: chuỗi ngày, số từ đã nhớ, số lượt ôn, sổ từ, bài đọc, thi thử, cặp thanh, học cả hai thứ tiếng.
   Tiến độ đếm từ dữ liệu sẵn có (hanngu.v1, eng.v1, days.v1, test.v1, tones.v1): đầu ngày và đầu tuần app ghi lại
   số đếm lúc đó, tiến độ là phần tăng thêm. Lưu ở localStorage "quests.v1". Lần đầu mở, huy hiệu đã đủ điều kiện
   được trao luôn mà không báo. Bọc Goal.onStudy để sau mỗi lượt học thì kiểm tra lại và báo khi xong nhiệm vụ. */
(function(){
  var app = document.getElementById('app'); if (!app || !window.Goal) return;
  var EN = document.body.classList.contains('app-en'), KEY = 'quests.v1';
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c] }) }
  function ymd(d){ return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') }
  function today(){ return ymd(new Date()) }
  function monday(){ var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return ymd(d) }
  function J(k){ try { var o = JSON.parse(localStorage.getItem(k) || 'null'); return o && typeof o === 'object' ? o : null } catch (e) { return null } }
  function load(){ return J(KEY) }
  function store(o){ try { localStorage.setItem(KEY, JSON.stringify(o)) } catch (e) {} }
  function hash(s){ var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h }

  /* số đếm hiện tại, gộp hai phần */
  function counts(){
    var c = { rev: 0, cards: 0, known: 0, saved: 0, read: 0, zhCards: 0, enCards: 0 };
    ['hanngu.v1', 'eng.v1'].forEach(function(k){
      var o = J(k); if (!o) return;
      var srs = o.srs || {}, n = 0;
      Object.keys(srs).forEach(function(w){ var x = srs[w] || {}; n++; c.rev += +x.r || 0; if ((x.b || 0) >= 2) c.known++ });
      c.cards += n; if (k === 'hanngu.v1') c.zhCards = n; else c.enCards = n;
      c.saved += Object.keys(o.saved || {}).length;
      if (k === 'hanngu.v1') c.read = Object.keys(o.read || {}).length;
    });
    var d = J('days.v1') || {}, t = J('test.v1') || {}, tn = J('tones.v1') || {};
    c.streak = Goal.streak({}, today()); c.goalDone = Goal.doneToday({}, today()) >= ((J('days.v1') || {}).goal || 10);
    var mk = [t.zh && t.zh.mock, t.en && t.en.mock].filter(Boolean);
    c.mockToday = mk.some(function(m){ return m.d === today() }) ? 1 : 0;
    c.mockBest = mk.reduce(function(a, m){ return Math.max(a, m.best || 0) }, 0);
    c.tonesBest = tn.best || 0;
    return c;
  }

  var DAILY = [
    { id: 'rev20', t: 'Ôn 20 thẻ nhớ', c: 'rev', n: 20, tip: 'Mục Ôn tập hoặc Ôn nhanh 3 phút ở trang chính.' },
    { id: 'new5', t: 'Học 5 từ mới', c: 'cards', n: 5, tip: 'Mở phần Thẻ nhớ của một bài chưa học.' },
    { id: 'known3', t: 'Nhớ chắc thêm 3 từ', c: 'known', n: 3, tip: 'Từ được tính là nhớ chắc khi bạn bấm Nhớ 2 lần liền ở các lần ôn khác nhau.' },
    { id: 'save2', t: 'Lưu 2 từ vào Sổ từ', c: 'saved', n: 2, tip: 'Bấm ☆ cạnh một từ trong bài học hoặc thẻ nhớ.' },
    { id: 'read1', t: 'Đọc xong 1 bài đọc tiếng Trung', c: 'read', n: 1, tip: 'Mục 📖 Bài đọc ở trang chính phần Trung.' },
    { id: 'mock1', t: 'Làm 1 đề thi thử', c: 'mockToday', n: 1, abs: 1, tip: 'Mục 📝 Kiểm tra và thi thử ở trang chính.' },
    { id: 'both', t: 'Học cả tiếng Trung và tiếng Anh hôm nay', special: 'both', n: 2, tip: 'Mỗi phần học ít nhất một lượt.' }
  ];
  var GOALQ = { id: 'goal', t: 'Đạt mục tiêu ngày', special: 'goal', n: 1, tip: 'Mục tiêu ngày đặt ở thẻ mục tiêu trên trang chính.' };
  var WEEKLY = [
    { id: 'w-days5', t: 'Học 5 ngày trong tuần', special: 'days', n: 5 },
    { id: 'w-rev100', t: 'Ôn 100 thẻ nhớ', c: 'rev', n: 100 },
    { id: 'w-new20', t: 'Học 20 từ mới', c: 'cards', n: 20 },
    { id: 'w-q10', t: 'Xong 10 nhiệm vụ ngày', special: 'dq', n: 10 }
  ];
  var BADGES = [
    { id: 's3', i: '🔥', t: 'Chuỗi 3 ngày', need: 'Học 3 ngày liên tiếp', ok: function(c){ return c.streak >= 3 } },
    { id: 's7', i: '🔥', t: 'Chuỗi 7 ngày', need: 'Học 7 ngày liên tiếp', ok: function(c){ return c.streak >= 7 } },
    { id: 's30', i: '🏆', t: 'Chuỗi 30 ngày', need: 'Học 30 ngày liên tiếp', ok: function(c){ return c.streak >= 30 } },
    { id: 'k50', i: '📗', t: 'Nhớ 50 từ', need: 'Nhớ chắc 50 từ', ok: function(c){ return c.known >= 50 } },
    { id: 'k150', i: '📘', t: 'Nhớ 150 từ', need: 'Nhớ chắc 150 từ', ok: function(c){ return c.known >= 150 } },
    { id: 'k300', i: '📕', t: 'Nhớ 300 từ', need: 'Nhớ chắc 300 từ', ok: function(c){ return c.known >= 300 } },
    { id: 'r500', i: '🃏', t: '500 lượt ôn', need: 'Chấm 500 lượt thẻ nhớ', ok: function(c){ return c.rev >= 500 } },
    { id: 'b20', i: '📒', t: 'Sổ từ 20 từ', need: 'Lưu 20 từ vào Sổ từ', ok: function(c){ return c.saved >= 20 } },
    { id: 'rd8', i: '📖', t: 'Đọc hết bài đọc', need: 'Đọc xong 8 bài đọc tiếng Trung', ok: function(c){ return c.read >= 8 } },
    { id: 'm60', i: '🎓', t: 'Đạt đề thi thử', need: 'Được từ 60/100 ở một đề thi thử', ok: function(c){ return c.mockBest >= 60 } },
    { id: 'm100', i: '💯', t: 'Điểm tuyệt đối', need: 'Được 100/100 ở một đề thi thử', ok: function(c){ return c.mockBest >= 100 } },
    { id: 'tn10', i: '🎵', t: 'Tai nghe thanh', need: 'Đúng 10/10 câu luyện cặp thanh', ok: function(c){ return c.tonesBest >= 10 } },
    { id: 'bi', i: '🌏', t: 'Song ngữ', need: 'Có thẻ nhớ ở cả tiếng Trung và tiếng Anh', ok: function(c){ return c.zhCards > 0 && c.enCards > 0 } },
    { id: 'q10', i: '✅', t: '10 nhiệm vụ', need: 'Xong 10 nhiệm vụ ngày', ok: function(c, q){ return (q.total || 0) >= 10 } },
    { id: 'q50', i: '🌟', t: '50 nhiệm vụ', need: 'Xong 50 nhiệm vụ ngày', ok: function(c, q){ return (q.total || 0) >= 50 } }
  ];
  function dailyFor(d){ var pool = DAILY.slice(), out = [GOALQ], h = hash(d); for (var k = 0; k < 2; k++) { out.push(pool.splice(h % pool.length, 1)[0]); h = hash(h + d + k) } return out }

  /* đổi ngày, đổi tuần: ghi lại số đếm làm mốc */
  function roll(q, c){
    var t = today(), w = monday(), ch = false;
    if (q.d !== t) { q.d = t; q.base = c; q.done = []; q.parts = []; ch = true }
    if (q.w !== w) { q.w = w; q.wbase = c; q.wdone = []; q.wdays = []; q.wq = 0; ch = true }
    return ch;
  }
  function prog(x, q, c, base, week){
    var v;
    if (x.special === 'goal') v = c.goalDone ? 1 : 0;
    else if (x.special === 'both') v = (q.parts || []).length;
    else if (x.special === 'days') v = (q.wdays || []).length;
    else if (x.special === 'dq') v = q.wq || 0;
    else if (x.abs) v = c[x.c];
    else v = Math.max(0, (c[x.c] || 0) - ((base || {})[x.c] || 0));
    return Math.min(x.n, v);
  }
  function check(silent){
    var q = load(), c = counts(), first = !q, msgs = [];
    q = q || { badges: {}, total: 0 };
    roll(q, c);
    dailyFor(q.d).forEach(function(x){ if (q.done.indexOf(x.id) < 0 && prog(x, q, c, q.base) >= x.n) { q.done.push(x.id); q.total = (q.total || 0) + 1; q.wq = (q.wq || 0) + 1; msgs.push('✅ Xong nhiệm vụ: ' + x.t) } });
    WEEKLY.forEach(function(x){ if (q.wdone.indexOf(x.id) < 0 && prog(x, q, c, q.wbase, 1) >= x.n) { q.wdone.push(x.id); msgs.push('🗓 Xong nhiệm vụ tuần: ' + x.t) } });
    BADGES.forEach(function(b){ if (!q.badges[b.id] && b.ok(c, q)) { q.badges[b.id] = today(); msgs.push('🏅 Huy hiệu mới: ' + b.i + ' ' + b.t) } });
    store(q);
    if (!first && !silent && msgs.length) { toast(msgs.join(' · ')); try { window.funConfetti && window.funConfetti() } catch (e) {} }
    return { q: q, c: c };
  }
  function toast(msg){
    var t = document.querySelector('.pwa-toast');
    if (!t) { t = document.createElement('div'); t.className = 'pwa-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t) }
    t.textContent = (!t.hidden && t.textContent ? t.textContent + ' ' : '') + msg; t.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(function(){ t.hidden = true; t.textContent = '' }, 6000);
  }

  /* sau mỗi lượt học: ghi ngày học, phần đang học, rồi kiểm tra (chờ trang lưu tiến độ xong) */
  var orig = Goal.onStudy;
  Goal.onStudy = function(){
    var r = orig.apply(this, arguments);
    try { var q = load() || { badges: {}, total: 0 }; roll(q, counts()); var p = EN ? 'en' : 'zh', t = today();
      if (q.parts.indexOf(p) < 0) q.parts.push(p); if (q.wdays.indexOf(t) < 0) q.wdays.push(t); store(q) } catch (e) {}
    clearTimeout(Goal.onStudy.t); Goal.onStudy.t = setTimeout(function(){ check(); refresh() }, 60);
    return r;
  };

  function bar(v, n){ return '<div class="bar qb"><i style="width:' + Math.round(v / n * 100) + '%"></i></div>' }
  function row(x, v, done){ return '<li class="' + (done ? 'qd' : '') + '"><span class="qt">' + (done ? '✅ ' : '') + esc(x.t) + '</span><span class="qn">' + v + '/' + x.n + '</span>' + bar(v, x.n) + '</li>' }
  function summary(){
    var s = check(1), q = s.q, c = s.c, got = Object.keys(q.badges).length;
    return '<h2>🎯 Nhiệm vụ hôm nay</h2><ul class="ql">' + dailyFor(q.d).map(function(x){ return row(x, prog(x, q, c, q.base), q.done.indexOf(x.id) >= 0) }).join('') + '</ul>' +
      '<p class="sub" style="margin:8px 0">Nhiệm vụ tuần: ' + q.wdone.length + '/' + WEEKLY.length + ' xong · Huy hiệu: ' + got + '/' + BADGES.length + '</p>' +
      '<div class="row" style="justify-content:flex-start"><button id="qOpen">Xem nhiệm vụ tuần và huy hiệu</button></div>';
  }
  function refresh(){ var b = document.getElementById('qk'); if (b) { b.innerHTML = summary(); b.querySelector('#qOpen').onclick = open } }

  var ov = null;
  function close(){ if (ov) { ov.remove(); ov = null; document.body.style.overflow = '' } }
  function open(){
    close(); var s = check(), q = s.q, c = s.c;
    ov = document.createElement('div'); ov.className = 'pp'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Nhiệm vụ và huy hiệu');
    ov.innerHTML = '<div class="pp-in"><button class="ghost" data-x>✕ Đóng</button><h1 style="margin-top:8px">🎯 Nhiệm vụ và huy hiệu</h1>' +
      '<p class="sub">Tính chung cho tiếng Trung và tiếng Anh. Nhiệm vụ ngày đổi mỗi ngày, nhiệm vụ tuần tính từ thứ Hai đến Chủ nhật.</p>' +
      '<h2>Hôm nay</h2><ul class="ql">' + dailyFor(q.d).map(function(x){ var v = prog(x, q, c, q.base), d = q.done.indexOf(x.id) >= 0; return row(x, v, d).replace('</li>', d ? '</li>' : '<small class="sub">' + esc(x.tip) + '</small></li>') }).join('') + '</ul>' +
      '<h2>Tuần này</h2><ul class="ql">' + WEEKLY.map(function(x){ return row(x, prog(x, q, c, q.wbase, 1), q.wdone.indexOf(x.id) >= 0) }).join('') + '</ul>' +
      '<h2>Huy hiệu (' + Object.keys(q.badges).length + '/' + BADGES.length + ')</h2><div class="bdg">' + BADGES.map(function(b){ var g = q.badges[b.id];
        return '<div class="card bd' + (g ? ' on' : '') + '"><span class="bi">' + b.i + '</span><b>' + esc(b.t) + '</b><small class="sub">' + (g ? 'Nhận ngày ' + esc(g.split('-').reverse().join('/')) : esc(b.need)) + '</small></div>' }).join('') + '</div>' +
      '<p class="note">Đã xong ' + (q.total || 0) + ' nhiệm vụ ngày từ trước tới nay.</p></div>';
    document.body.appendChild(ov); document.body.style.overflow = 'hidden';
    ov.addEventListener('click', function(e){ if (e.target.closest('[data-x]')) close() });
  }
  window.openQuests = open;

  var css = document.createElement('style');
  css.textContent = '#qk{margin-top:16px}#qk h2{margin-top:0}.ql{list-style:none;padding:0;margin:0}.ql li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;padding:8px 0;border-bottom:1px solid var(--line)}' +
    '.ql li:last-child{border-bottom:0}.ql .qb{grid-column:1/-1;height:8px;margin:2px 0 0}.ql small{grid-column:1/-1;margin:0}.ql .qn{font-variant-numeric:tabular-nums;color:var(--mute)}.ql li.qd .qt{color:var(--jade)}' +
    '.bdg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.bd{padding:12px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px;opacity:.5;filter:grayscale(1)}' +
    '.bd.on{opacity:1;filter:none}.bd .bi{font-size:34px}.bd small{font-size:13px}' +
    '.pp{position:fixed;inset:0;z-index:65;background:var(--bg);overflow-y:auto;-webkit-overflow-scrolling:touch}.pp-in{max-width:900px;margin:auto;padding:16px max(4vw,16px) calc(40px + env(safe-area-inset-bottom))}';
  document.head.appendChild(css);

  function place(){
    if (!app.querySelector('.hero') || document.getElementById('qk')) return;
    var box = document.createElement('section'); box.id = 'qk'; box.className = 'card';
    var g = document.getElementById('goalCard');
    if (g && g.parentNode) g.parentNode.insertBefore(box, g.nextSibling); else app.appendChild(box);
    check(); box.innerHTML = summary(); box.querySelector('#qOpen').onclick = open;
  }
  check();
  new MutationObserver(place).observe(app, { childList: true });
  place();
  addEventListener('keydown', function(e){ if (e.key === 'Escape' && ov) close() });
})();
