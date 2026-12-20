/* Nhận ý kiến người học, dùng chung cho phần Trung và phần Anh.
   Mục "Góp ý cho app" ở cuối trang chính và nút "Báo lỗi bài này" ở cuối mỗi bài.
   Ý kiến gửi qua Web3Forms về email chủ app (cùng khóa với lib/visit.js, khóa công khai).
   Chỉ gửi nội dung người học viết, email nếu họ tự điền, phần đang học và loại máy.
   Mất mạng thì giữ lại trên máy và tự gửi khi có mạng. */
(function(){
  var app = document.getElementById('app'); if (!app) return;
  var KEY = '4904fa93-76f1-472a-84aa-f7d3641da367';
  var URL_ = 'https://api.web3forms.com/submit', Q = 'feedback.queue', MAXLEN = 2000;
  var EN = document.body.classList.contains('app-en');
  var KINDS = ['Góp ý', 'Báo lỗi', 'Muốn có bài mới'];
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c] }) }
  function queue(){ try { return JSON.parse(localStorage.getItem(Q) || '[]') } catch (e) { return [] } }
  function setQueue(a){ try { if (a.length) localStorage.setItem(Q, JSON.stringify(a.slice(-20))); else localStorage.removeItem(Q) } catch (e) {} }
  function toast(msg){
    var t = document.querySelector('.pwa-toast');
    if (!t) { t = document.createElement('div'); t.className = 'pwa-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t) }
    t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function(){ t.hidden = true }, 4500);
  }
  function device(){
    var ua = navigator.userAgent || '', os = /iPhone|iPad/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac OS X/.test(ua) ? 'macOS' : 'Khác';
    var br = /Zalo/i.test(ua) ? 'Zalo' : /FBAN|FBAV/.test(ua) ? 'Facebook' : /coc_coc/.test(ua) ? 'Cốc Cốc' : /Edg/.test(ua) ? 'Edge' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /Firefox|FxiOS/.test(ua) ? 'Firefox' : /Chrome|CriOS/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'Khác';
    var mode = (matchMedia('(display-mode: standalone)').matches || navigator.standalone) ? ', đã cài app' : '';
    return os + ' · ' + br + ' · ' + screen.width + '×' + screen.height + mode;
  }
  function where(){
    var h = location.hash.slice(1), part = EN ? 'Tiếng Anh' : 'Tiếng Trung', h1 = app.querySelector('h1');
    if (h.indexOf('bai-') === 0 && h1) return part + ' · ' + h1.textContent.trim().slice(0, 120);
    return part + (h ? ' · ' + h : ' · Trang chính');
  }

  function post(item){
    var d = {
      access_key: KEY, from_name: 'App học tiếng', botcheck: '',
      subject: 'Ý kiến người học: ' + item.kind + ' · ' + item.where.split(' · ')[0],
      'Loại': item.kind, 'Nội dung': item.text, 'Đang học': item.where, 'Thiết bị': item.device,
      'Thời gian (giờ máy)': item.time
    };
    if (item.email) d.email = item.email;
    return fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) })
      .then(function(r){ return r.json().catch(function(){ return {} }).then(function(j){ if (!r.ok || j.success === false) { var e = new Error(j.message || ('HTTP ' + r.status)); e.server = true; throw e } }) });
  }
  var flushing = false;
  function flush(){
    if (flushing || navigator.onLine === false) return;
    var a = queue(); if (!a.length) return;
    flushing = true;
    var item = a[0];
    post(item).then(function(){ setQueue(queue().slice(1)); flushing = false; toast('Đã gửi ý kiến bạn viết lúc mất mạng. Cảm ơn bạn!'); flush() },
      function(e){ if (e && e.server) setQueue(queue().slice(1)); flushing = false });
  }
  addEventListener('online', flush);

  function open(kind){
    var s = document.createElement('div'); s.className = 'pwa-sheet';
    s.innerHTML = '<div><form class="fb" role="dialog" aria-modal="true" aria-label="Gửi ý kiến"><h3>💬 Gửi ý kiến cho app</h3>' +
      '<label>Loại<select name="kind">' + KINDS.map(function(k){ return '<option' + (k === kind ? ' selected' : '') + '>' + k + '</option>' }).join('') + '</select></label>' +
      '<label>Nội dung<textarea name="text" rows="5" maxlength="' + MAXLEN + '" required placeholder="Bạn thấy chỗ nào chưa ổn, hay muốn app có thêm gì?"></textarea></label>' +
      '<label>Email để được trả lời (không bắt buộc)<input name="email" type="email" autocomplete="email" placeholder="ban@vidu.com"></label>' +
      '<small>Gửi kèm: ' + esc(where()) + ', loại máy và trình duyệt. Không gửi tiến độ học.</small>' +
      '<div class="row"><button type="button" class="ghost" data-x>Đóng</button><button class="pri" type="submit">Gửi</button></div></form></div>';
    var f = s.querySelector('form'), el = function(n){ return f.querySelector('[name=' + n + ']') };
    s.addEventListener('click', function(e){ if (e.target === s || e.target.hasAttribute('data-x')) s.remove() });
    f.addEventListener('submit', function(e){
      e.preventDefault();
      var text = el('text').value.trim(); if (!text) { el('text').focus(); return }
      var item = { kind: el('kind').value, text: text.slice(0, MAXLEN), email: el('email').value.trim().slice(0, 120), where: where(), device: device(), time: new Date().toLocaleString('vi-VN') };
      var btn = f.querySelector('[type=submit]'); btn.disabled = true; btn.textContent = 'Đang gửi…';
      function keep(){ var a = queue(); a.push(item); setQueue(a); s.remove(); toast('Đang mất mạng. Ý kiến được giữ trên máy và sẽ tự gửi khi có mạng.') }
      if (navigator.onLine === false) { keep(); return }
      post(item).then(function(){ s.remove(); toast('Đã gửi. Cảm ơn bạn đã góp ý! 🙏') }, function(err){
        if (err && err.server) { btn.disabled = false; btn.textContent = 'Gửi'; toast('Chưa gửi được (' + err.message + '). Bạn thử lại sau nhé.') }
        else keep();
      });
    });
    document.body.appendChild(s);
    el('text').focus();
  }
  window.openFeedback = open;

  var css = document.createElement('style');
  css.textContent = '#fbk{margin-top:16px}#fbk h2{margin-top:0}#fbk .row,.fb .row{justify-content:flex-start}' +
    '.fb label{display:block;font-weight:600;margin:10px 0}.fb select,.fb textarea,.fb input{display:block;width:100%;margin-top:4px;font:inherit;font-weight:400;padding:10px;border:1.5px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink)}' +
    '.fb small{display:block;color:var(--mute)}.fb .row{justify-content:flex-end}.fb .row button{width:auto}.fbl{margin:24px 0 8px}';
  document.head.appendChild(css);

  function place(){
    if (app.querySelector('.hero')) {
      if (!document.getElementById('fbk')) {
        var box = document.createElement('section'); box.id = 'fbk'; box.className = 'card';
        box.innerHTML = '<h2>💬 Góp ý cho app</h2><p class="sub">Bạn thấy lỗi, chỗ khó hiểu, hay muốn học thêm chủ đề nào? Viết vài dòng, mình đọc hết và cập nhật app mỗi tuần.</p>' +
          '<div class="row"><button class="pri" data-k="Góp ý">Gửi góp ý</button><button data-k="Báo lỗi">🐞 Báo lỗi</button><button data-k="Muốn có bài mới">Muốn có bài mới</button></div>';
        box.querySelectorAll('[data-k]').forEach(function(b){ b.onclick = function(){ open(b.dataset.k) } });
        var bk = document.getElementById('bk'); if (bk && bk.parentNode === app) app.insertBefore(box, bk); else app.appendChild(box);
      }
    } else if (location.hash.indexOf('#bai-') === 0 && app.querySelector('h1') && !app.querySelector('.fbl')) {
      var p = document.createElement('p'); p.className = 'fbl';
      p.innerHTML = '<button class="ghost">🐞 Báo lỗi hoặc góp ý cho bài này</button>';
      p.querySelector('button').onclick = function(){ open('Báo lỗi') };
      app.appendChild(p);
    }
  }
  new MutationObserver(place).observe(app, { childList: true });
  place();
  setTimeout(flush, 3000);
})();
