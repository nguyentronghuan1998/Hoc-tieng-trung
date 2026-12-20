/* Cài app lên màn hình chính và học offline.
   Đăng ký service worker (sw.js), hiện nút "Cài app" trên thanh đầu trang khi máy cho cài,
   hướng dẫn cài trên iPhone/iPad và trong Zalo/Facebook, báo khi mất mạng.
   Không đụng vào dữ liệu học hay tiến độ. */
(function(){
  var standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var inApp = /Zalo|FBAN|FBAV|Instagram|Line\//i.test(ua);
  var LS = 'pwa.v1', st = {};
  try { st = JSON.parse(localStorage.getItem(LS) || '{}') } catch (e) {}
  function save(){ try { localStorage.setItem(LS, JSON.stringify(st)) } catch (e) {} }

  var css = document.createElement('style');
  css.textContent =
    '.pwa-btn{min-height:0;color:#fff;background:transparent;border:1.5px solid rgba(255,255,255,.6);border-radius:99px;padding:6px 14px;font-size:14px;font-weight:600}' +
    '.pwa-btn:hover{background:rgba(255,255,255,.15)}' +
    '@media(max-width:480px){.pwa-btn{order:3}}' +
    '.pwa-toast{position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:60;background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:12px;font-size:14px;max-width:min(92vw,420px);box-shadow:0 6px 24px rgba(0,0,0,.25);text-align:center}' +
    '.pwa-sheet{position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.45);display:grid;place-items:end center}' +
    '.pwa-sheet>div{background:var(--paper);color:var(--ink);width:min(100%,480px);border-radius:18px 18px 0 0;padding:20px 20px calc(20px + env(safe-area-inset-bottom))}' +
    '.pwa-sheet h3{margin:0 0 8px}.pwa-sheet ol{margin:8px 0 16px;padding-left:22px}.pwa-sheet li{margin:6px 0}' +
    '.pwa-sheet button{width:100%}';
  document.head.appendChild(css);

  var toastT;
  function toast(msg, ms){
    var t = document.querySelector('.pwa-toast');
    if (!t) { t = document.createElement('div'); t.className = 'pwa-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t) }
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function(){ t.hidden = true }, ms || 4000);
  }

  function sheet(title, steps){
    var s = document.createElement('div'); s.className = 'pwa-sheet';
    s.innerHTML = '<div role="dialog" aria-modal="true" aria-label="' + title + '"><h3>' + title + '</h3><ol>' +
      steps.map(function(x){ return '<li>' + x + '</li>' }).join('') + '</ol><button class="pri">Đã hiểu</button></div>';
    s.addEventListener('click', function(e){ if (e.target === s || e.target.tagName === 'BUTTON') s.remove() });
    document.body.appendChild(s);
    s.querySelector('button').focus();
  }

  var deferred = null, btn = null;
  function showButton(){
    if (standalone || btn) return;
    var bar = document.querySelector('header .in'); if (!bar) return;
    btn = document.createElement('button'); btn.type = 'button'; btn.className = 'pwa-btn';
    btn.textContent = '📲 Cài app';
    var sw = bar.querySelector('.sw');
    bar.insertBefore(btn, sw ? sw.nextSibling : bar.lastChild);
    btn.addEventListener('click', function(){
      if (deferred) {
        deferred.prompt();
        deferred.userChoice.then(function(c){ if (c && c.outcome === 'accepted') { btn.remove(); btn = null } deferred = null });
      } else if (inApp) {
        sheet('Mở bằng trình duyệt để cài app', [
          'Bấm nút <b>⋯</b> ở góc trên bên phải.',
          'Chọn <b>Mở bằng trình duyệt</b> (Chrome hoặc Safari).',
          'Trong trình duyệt, bấm <b>📲 Cài app</b> lần nữa.']);
      } else if (ios) {
        sheet('Cài app lên iPhone, iPad', [
          'Mở trang này bằng <b>Safari</b>.',
          'Bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên lên) ở thanh dưới.',
          'Chọn <b>Thêm vào MH chính</b>, rồi bấm <b>Thêm</b>.']);
      } else {
        sheet('Cài app', [
          'Mở menu của trình duyệt (nút <b>⋮</b>).',
          'Chọn <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>.']);
      }
    });
  }

  window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); deferred = e; showButton() });
  window.addEventListener('appinstalled', function(){ if (btn) { btn.remove(); btn = null } toast('Đã cài app. Mở từ màn hình chính nhé! 🎉') });
  // iPhone/iPad và trình duyệt trong Zalo, Facebook không có sự kiện cài, nên hiện nút luôn
  if (!standalone && (ios || inApp)) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showButton); else showButton();
  }

  window.addEventListener('offline', function(){ toast('Đang mất mạng. Bạn vẫn học được các bài đã mở trước đó.', 5000) });
  window.addEventListener('online', function(){ toast('Đã có mạng trở lại.', 2500) });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    var had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').then(function(reg){
      if (st.ready) return;
      var w = reg.installing || reg.waiting;
      function ready(){ st.ready = 1; save(); if (!had) toast('App đã lưu vào máy, giờ học được cả khi mất mạng. ✈️', 5000) }
      if (reg.active && !w) { st.ready = 1; save(); return }
      if (w) w.addEventListener('statechange', function(){ if (w.state === 'activated') ready() });
    }).catch(function(e){ console.warn('sw', e) });
  }
})();
