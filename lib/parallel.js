/* Học song song tiếng Trung và tiếng Anh theo cùng chủ đề, dùng chung cho cả hai phần.
   Mục "🔀 Học song song" ở trang chính mở một màn riêng:
   - danh sách cặp chủ đề Trung và Anh cùng nội dung (chỉ mở khi cả hai bên đã mở khóa),
   - bảng 3 cột Việt, Trung, Anh: từ có cùng nghĩa tiếng Việt đứng chung một hàng,
   - câu đố "chọn từ tiếng Anh cho chữ Hán" và ngược lại, dùng các cặp từ cùng nghĩa trong cả hai kho.
   Chỉ đọc data/lessons.json, data/english.json và tiến độ trong máy; làm xong một câu đố tính một lượt học. */
(function(){
  var app = document.getElementById('app'); if (!app) return;
  /* Cặp chủ đề: [tên bên Trung, tên bên Anh]. Bên Anh có thể là chủ đề mở dần hoặc bài cố định. */
  var PAIRS = [['Cơ thể','Cơ thể'],['Động vật','Động vật'],['Sở thích','Sở thích'],['Thể thao','Thể thao'],['Quần áo','Quần áo'],
    ['Phương tiện đi lại','Phương tiện'],['Ở lớp học','Ở trường'],['Điện thoại và mạng','Điện thoại và mạng'],['Cảm xúc','Cảm xúc'],
    ['Bốn mùa','Bốn mùa và thiên nhiên'],['Nấu ăn và mùi vị','Nấu ăn'],['Ngày lễ','Ngày lễ và bữa tiệc'],['Ngoại hình và tính cách','Ngoại hình và tính cách'],
    ['Sức khỏe','Đi khám bệnh'],['Hoa quả và đồ uống','Đồ ăn và đồ uống'],['Màu sắc','Màu sắc và đồ vật'],['Trong nhà','Nhà cửa'],
    ['Đi du lịch','Du lịch và khách sạn'],['Nghề nghiệp','Công việc'],['Quanh thành phố','Hỏi đường']];
  var SPK = '🔊';
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c] }) }
  function key(s){ return String(s || '').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ').trim() }
  function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t } return a }
  function today(){ var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') }
  function unlk(k){ try { var o = JSON.parse(localStorage.getItem(k) || '{}'); return o.unlk || 1 } catch (e) { return 1 } }
  function speak(t, lang){
    var ss = window.speechSynthesis; if (!ss || !window.SpeechSynthesisUtterance) return;
    try { ss.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = lang; u.rate = .9;
      var v = (ss.getVoices() || []).filter(function(x){ return x.lang && x.lang.toLowerCase().indexOf(lang.slice(0, 2).toLowerCase()) === 0 });
      if (lang === 'zh-CN') v = v.filter(function(x){ return /CN|Hans|cmn/i.test(x.lang) }).concat(v);
      if (v[0]) u.voice = v[0]; ss.speak(u) } catch (e) {}
  }

  var DATA = null;
  function load(){
    if (DATA) return DATA;
    DATA = Promise.all(['data/lessons.json', 'data/english.json'].map(function(u){ return fetch(u).then(function(r){ if (!r.ok) throw new Error(u); return r.json() }) }))
      .then(function(r){
        var Z = r[0], E = r[1];
        var zAll = Z.levels.reduce(function(a, lv){ return a.concat(lv.lessons) }, []).concat(Z.topics || []);
        var eAll = E.levels.reduce(function(a, lv){ return a.concat(lv.lessons) }, []).concat(E.topics || []);
        /* từ cùng nghĩa tiếng Việt ở hai kho */
        var ev = {}; eAll.forEach(function(l){ l.words.forEach(function(w){ var k = key(w.v); if (k && !ev[k]) ev[k] = w }) });
        var match = [], seen = {};
        zAll.forEach(function(l){ l.words.forEach(function(w){ var k = key(w.v); if (k && ev[k] && !seen[k]) { seen[k] = 1; match.push({ v: w.v, z: w, e: ev[k] }) } }) });
        var zOpen = unlk('hanngu.v1'), eOpen = unlk('eng.v1');
        var pairs = PAIRS.map(function(p){
          var zi = (Z.topics || []).findIndex(function(t){ return t.title === p[0] }); if (zi < 0) return null;
          var ei = (E.topics || []).findIndex(function(t){ return t.title === p[1] }), el = null;
          if (ei < 0) { E.levels.forEach(function(lv){ lv.lessons.forEach(function(l){ if (l.title === p[1]) el = l }) }); if (!el) return null }
          return { z: Z.topics[zi], e: ei >= 0 ? E.topics[ei] : el, open: zi < zOpen && (ei < 0 || ei < eOpen) };
        }).filter(Boolean);
        return { pairs: pairs, match: match };
      });
    DATA.catch(function(){ DATA = null });
    return DATA;
  }

  /* ---------- màn riêng ---------- */
  var ov = null;
  function close(){ if (ov) { ov.remove(); ov = null; document.body.style.overflow = ''; try { speechSynthesis.cancel() } catch (e) {} } }
  function open(){
    close();
    ov = document.createElement('div'); ov.className = 'pp'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Học song song');
    ov.innerHTML = '<div class="pp-in"><p class="empty">Đang tải…</p></div>';
    document.body.appendChild(ov); document.body.style.overflow = 'hidden';
    ov.addEventListener('click', function(e){
      var t = e.target.closest('[data-sz],[data-se],[data-x]'); if (!t) return;
      if (t.hasAttribute('data-x')) close();
      else if (t.hasAttribute('data-sz')) speak(t.getAttribute('data-sz'), 'zh-CN');
      else speak(t.getAttribute('data-se'), 'en-US');
    });
    load().then(list, function(){ body('<p class="empty">Không tải được bài học. Kiểm tra mạng rồi thử lại nhé.</p>') });
  }
  function body(html){ if (!ov) return; var b = ov.querySelector('.pp-in'); b.innerHTML = html; b.scrollTop = 0; ov.scrollTop = 0; return b }
  var top = '<button class="ghost" data-x>✕ Đóng</button>';

  function list(d){
    var open_ = d.pairs.filter(function(p){ return p.open }).length;
    var b = body(top + '<h1 style="margin-top:8px">🔀 Học song song Trung và Anh</h1>' +
      '<p class="sub">Cùng một chủ đề, xem cách nói tiếng Trung và tiếng Anh cạnh nhau. Từ có cùng nghĩa đứng chung một hàng. Chủ đề mở khi bạn đã mở nó ở cả hai phần (' + open_ + '/' + d.pairs.length + ' cặp đã mở).</p>' +
      '<button class="pri" id="ppAll">🎯 Câu đố: chọn từ tiếng Anh cho chữ Hán</button>' +
      '<div class="pp-grid">' + d.pairs.map(function(p, i){
        return '<button class="card pp-pair" data-p="' + i + '"' + (p.open ? '' : ' disabled') + '><b>' + esc(p.z.title) + '</b><span class="sub">汉 ' + esc(p.z.title) + ' · Aa ' + esc(p.e.title) + '</span>' + (p.open ? '' : '<small>🔒 Học tiếp để mở ở cả hai phần</small>') + '</button>' }).join('') + '</div>');
    b.querySelector('#ppAll').onclick = function(){ quiz(d, null) };
    b.querySelectorAll('[data-p]').forEach(function(x){ x.onclick = function(){ pair(d, d.pairs[+x.getAttribute('data-p')]) } });
  }
  function zCell(w){ return '<span class="zh pz">' + esc(w.h) + '</span> <button class="spk2" data-sz="' + esc(w.h) + '" aria-label="Nghe tiếng Trung">' + SPK + '</button><small>' + esc(w.p) + '</small>' }
  function eCell(w){ return '<span class="pe">' + esc(w.w) + '</span> <button class="spk2" data-se="' + esc(w.w) + '" aria-label="Nghe tiếng Anh">' + SPK + '</button><small>' + esc(w.ipa || '') + '</small>' }
  function rowsFor(p){
    var ev = {}, used = {}; p.e.words.forEach(function(w){ ev[key(w.v)] = w });
    var both = [], zo = [];
    p.z.words.forEach(function(w){ var m = ev[key(w.v)]; if (m && !used[key(w.v)]) { used[key(w.v)] = 1; both.push([w.v, w, m]) } else zo.push([w.v, w, null]) });
    var eo = p.e.words.filter(function(w){ return !used[key(w.v)] }).map(function(w){ return [w.v, null, w] });
    return { both: both, rows: both.concat(zo, eo) };
  }
  function pair(d, p){
    var r = rowsFor(p);
    var b = body('<div class="row" style="justify-content:space-between;margin:0"><button class="ghost" id="ppBack">← Các chủ đề</button>' + top + '</div>' +
      '<h1 style="margin-top:8px">' + esc(p.z.title) + '</h1><p class="sub">汉 ' + esc(p.z.desc || '') + '<br>Aa ' + esc(p.e.desc || '') + '</p>' +
      (r.both.length ? '<p class="sub">' + r.both.length + ' nghĩa có ở cả hai tiếng, xếp ở đầu bảng.</p>' : '') +
      '<div class="pp-tw"><table class="pp-t"><thead><tr><th>Tiếng Việt</th><th>Tiếng Trung</th><th>Tiếng Anh</th></tr></thead><tbody>' +
      r.rows.map(function(x){ return '<tr' + (x[1] && x[2] ? ' class="both"' : '') + '><td>' + esc(x[0]) + '</td><td>' + (x[1] ? zCell(x[1]) : '<span class="sub">·</span>') + '</td><td>' + (x[2] ? eCell(x[2]) : '<span class="sub">·</span>') + '</td></tr>' }).join('') +
      '</tbody></table></div>' +
      '<div class="row"><button class="pri" id="ppQ">🎯 Câu đố chủ đề này</button></div>');
    b.querySelector('#ppBack').onclick = function(){ list(d) };
    b.querySelector('#ppQ').onclick = function(){ quiz(d, p) };
  }

  function quiz(d, p){
    var pool = d.match;
    var first = p ? rowsFor(p).both.map(function(x){ return { v: x[0], z: x[1], e: x[2] } }) : [];
    var seen = {}, qs = shuffle(first).concat(shuffle(pool)).filter(function(m){ if (seen[m.z.h]) return false; seen[m.z.h] = 1; return true }).slice(0, 8)
      .map(function(m, i){ return { m: m, dir: i % 2 } });
    if (qs.length < 4) { body(top + '<p class="empty">Chưa đủ từ để làm câu đố.</p>'); return }
    var i = 0, score = 0, back = function(){ p ? pair(d, p) : list(d) };
    var show = function(){
      if (i >= qs.length) {
        var b0 = body(top + '<div class="quiz card"><h2 style="margin-top:0">Kết quả: ' + score + '/' + qs.length + '</h2><p>' + (score >= qs.length * .8 ? 'Tuyệt vời! Bạn nối được cả hai thứ tiếng.' : 'Xem lại bảng song song rồi thử lần nữa nhé.') + '</p>' +
          '<div class="row"><button class="pri" id="ppAgain">Làm lại</button><button id="ppBack">← Quay lại</button></div></div>');
        b0.querySelector('#ppAgain').onclick = function(){ quiz(d, p) }; b0.querySelector('#ppBack').onclick = back;
        try { if (window.Goal) window.Goal.announce(window.Goal.onStudy({}, today())) } catch (e) {}
        return;
      }
      var q = qs[i], m = q.m;
      var others = shuffle(pool.filter(function(x){ return x.z.h !== m.z.h && key(x.v) !== key(m.v) })).slice(0, 3);
      var opts = shuffle([m].concat(others));
      var ask = q.dir ? '<p class="sub" style="margin:0">Chữ Hán nào có cùng nghĩa với từ tiếng Anh này?</p><div class="pp-big">' + esc(m.e.w) + ' <button class="spk2" data-se="' + esc(m.e.w) + '" aria-label="Nghe">' + SPK + '</button></div><div class="sub">' + esc(m.e.ipa || '') + '</div>'
        : '<p class="sub" style="margin:0">Từ tiếng Anh nào có cùng nghĩa với chữ Hán này?</p><div class="pp-big zh">' + esc(m.z.h) + ' <button class="spk2" data-sz="' + esc(m.z.h) + '" aria-label="Nghe">' + SPK + '</button></div><div class="sub">' + esc(m.z.p) + '</div>';
      var b = body(top + '<div class="quiz"><div class="bar"><i style="width:' + (i / qs.length * 100) + '%"></i></div><p class="sub">Câu ' + (i + 1) + '/' + qs.length + '</p>' + ask +
        '<div class="opts">' + opts.map(function(o, j){ return '<button data-o="' + j + '" class="' + (q.dir ? 'zh' : '') + '" style="' + (q.dir ? 'font-size:24px' : 'font-size:19px;font-weight:600') + '">' + esc(q.dir ? o.z.h : o.e.w) + '</button>' }).join('') + '</div><div class="fb" id="ppFb"></div></div>');
      if (q.dir) speak(m.e.w, 'en-US'); else speak(m.z.h, 'zh-CN');
      b.querySelectorAll('[data-o]').forEach(function(x){ x.onclick = function(){
        var o = opts[+x.getAttribute('data-o')], ok = o === m; if (ok) score++;
        b.querySelectorAll('[data-o]').forEach(function(y){ y.disabled = true; if (opts[+y.getAttribute('data-o')] === m) y.classList.add('right') }); if (!ok) x.classList.add('wrong');
        b.querySelector('#ppFb').innerHTML = (ok ? '<span class="ok-t">Đúng rồi!</span> ' : '<span class="bad-t">Chưa đúng.</span> ') + '<span class="zh">' + esc(m.z.h) + '</span> (' + esc(m.z.p) + ') = ' + esc(m.e.w) + ' = ' + esc(m.v) +
          '<div class="row"><button class="pri" id="ppNext">Tiếp tục</button></div>';
        if (ok) try { window.funConfetti && window.funConfetti() } catch (e) {}
        var nx = b.querySelector('#ppNext'); nx.onclick = function(){ i++; show() }; nx.focus();
      } });
    };
    show();
  }
  window.openParallel = open;

  var css = document.createElement('style');
  css.textContent = '.pp{position:fixed;inset:0;z-index:65;background:var(--bg);overflow-y:auto;-webkit-overflow-scrolling:touch}' +
    '.pp-in{max-width:900px;margin:auto;padding:16px max(4vw,16px) calc(40px + env(safe-area-inset-bottom))}' +
    '.pp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;margin-top:16px}' +
    '.pp-pair{text-align:left;display:flex;flex-direction:column;gap:4px}.pp-pair .sub{margin:0;font-size:14px}.pp-pair small{color:var(--mute)}' +
    '.pp-tw{overflow-x:auto;margin:12px 0}.pp-t{width:100%;border-collapse:collapse;min-width:520px}.pp-t th,.pp-t td{text-align:left;padding:10px 8px;border-bottom:1px solid var(--line);vertical-align:top}' +
    '.pp-t th{font-size:14px;color:var(--mute)}.pp-t tr.both td{background:color-mix(in srgb,var(--jade) 9%,transparent)}.pp-t small{display:block;color:var(--mute)}' +
    '.pz{font-size:22px}.pe{font-weight:600}.spk2{min-height:0;padding:0 6px;border:0;background:transparent;font-size:16px}' +
    '.pp-big{font-size:clamp(30px,8vw,48px);font-weight:700;margin:6px 0}#ppk{margin-top:16px}#ppk h2{margin-top:0}';
  document.head.appendChild(css);

  function place(){
    if (!app.querySelector('.hero') || document.getElementById('ppk')) return;
    var box = document.createElement('section'); box.id = 'ppk'; box.className = 'card';
    box.innerHTML = '<h2>🔀 Học song song Trung và Anh</h2><p class="sub">Cùng một chủ đề, xem tiếng Trung và tiếng Anh cạnh nhau, rồi làm câu đố chọn từ tiếng Anh cho chữ Hán.</p><div class="row" style="justify-content:flex-start"><button class="pri">Mở học song song</button></div>';
    box.querySelector('button').onclick = open;
    var anchor = document.getElementById('fbk') || document.getElementById('bk');
    if (anchor && anchor.parentNode === app) app.insertBefore(box, anchor); else app.appendChild(box);
  }
  new MutationObserver(place).observe(app, { childList: true });
  place();
  addEventListener('keydown', function(e){ if (e.key === 'Escape' && ov) close() });
})();
