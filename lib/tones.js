/* Luyện cặp thanh điệu, chỉ cho phần tiếng Trung.
   Mục "🎵 Luyện cặp thanh điệu" ở trang chính mở một màn riêng:
   - câu đố: nghe một từ hai âm tiết, chọn cặp thanh (ví dụ thanh 2 + thanh 4),
   - bảng 20 cặp thanh, mỗi ô một từ mẫu lấy từ bài học, bấm để nghe.
   Từ lấy từ data/lessons.json (từ đúng 2 chữ Hán, 2 âm tiết). Cặp hay nhầm được hỏi nhiều hơn,
   lưu ở localStorage "tones.v1" (best: điểm cao nhất, miss: số lần nhầm theo cặp). Xong một câu đố tính một lượt học. */
(function(){
  var app = document.getElementById('app'); if (!app || document.body.classList.contains('app-en')) return;
  var V = 'aeiouüvāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ';
  var SYL = new RegExp('(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?([' + V + ']+)(ng(?![' + V + '])|n(?![' + V + '])|r(?![' + V + ']))?', 'gi');
  var TM = [['āēīōūǖ', 1], ['áéíóúǘ', 2], ['ǎěǐǒǔǚ', 3], ['àèìòùǜ', 4]];
  var NAME = ['', 'ngang, cao', 'đi lên', 'xuống rồi lên', 'đi xuống', 'nhẹ'];
  var KEY = 'tones.v1', N = 10;
  function toneOf(s){ for (var i = 0; i < TM.length; i++) for (var j = 0; j < s.length; j++) if (TM[i][0].indexOf(s[j]) >= 0) return TM[i][1]; return 5 }
  function isHan(c){ return /[一-鿿]/.test(c) }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c] }) }
  function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t } return a }
  function today(){ var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') }
  function st(){ try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); o.miss = o.miss || {}; return o } catch (e) { return { miss: {} } } }
  function save(o){ try { localStorage.setItem(KEY, JSON.stringify(o)) } catch (e) {} }
  function speak(t, slow){
    var ss = window.speechSynthesis; if (!ss || !window.SpeechSynthesisUtterance) return;
    try { ss.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = 'zh-CN'; u.rate = slow ? .55 : .85;
      var v = (ss.getVoices() || []).filter(function(x){ return /^zh/i.test(x.lang) });
      v = v.filter(function(x){ return /CN|Hans|cmn/i.test(x.lang) }).concat(v); if (v[0]) u.voice = v[0]; ss.speak(u) } catch (e) {}
  }
  /* hình đường thanh nhỏ: thang 5 bậc, cao = 5 */
  var PTS = { 1: [[0, 5], [1, 5]], 2: [[0, 3], [1, 5]], 3: [[0, 2], [.45, 1], [1, 4]], 4: [[0, 5], [1, 1]], 5: [[.4, 3], [.6, 3]] };
  function curve(t){
    var d = PTS[t].map(function(p, i){ return (i ? 'L' : 'M') + (4 + p[0] * 28).toFixed(1) + ' ' + (4 + (5 - p[1]) * 5).toFixed(1) }).join(' ');
    return '<svg class="tc t' + t + '" viewBox="0 0 36 28" width="36" height="28" aria-hidden="true"><path d="M4 4H32M4 24H32" stroke="currentColor" stroke-opacity=".15"/><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="' + (t === 5 ? 5 : 3) + '" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  function label(p){ return 'Thanh ' + p[0] + ' + thanh ' + p[1] }
  function chip(p){ return '<span class="tpair">' + curve(+p[0]) + curve(+p[1]) + '<b>' + p[0] + ' + ' + p[1] + '</b></span>' }
  function colorPy(p){
    return (p.match(/\S+/g) || []).map(function(tok){
      var out = '', rest = tok, m = tok.match(SYL) || [];
      m.forEach(function(s){ var i = rest.indexOf(s); out += esc(rest.slice(0, i)) + '<span class="t' + toneOf(s) + '">' + esc(s) + '</span>'; rest = rest.slice(i + s.length) });
      return out + esc(rest);
    }).join(' ');
  }

  var DATA = null;
  function load(){
    if (DATA) return DATA;
    DATA = fetch('data/lessons.json').then(function(r){ if (!r.ok) throw new Error('lessons'); return r.json() }).then(function(d){
      var seen = {}, words = [];
      d.levels.reduce(function(a, lv){ return a.concat(lv.lessons) }, []).concat(d.topics || []).forEach(function(l){ l.words.forEach(function(w){
        var hs = Array.from(w.h).filter(isHan), ss = w.p.match(SYL) || [];
        if (hs.length === 2 && ss.length === 2 && !seen[w.h]) { seen[w.h] = 1; words.push({ h: w.h, p: w.p, v: w.v, t: ss.map(toneOf).join('') }) }
      }) });
      var by = {}; words.forEach(function(w){ (by[w.t] = by[w.t] || []).push(w) });
      return { words: words, by: by };
    });
    DATA.catch(function(){ DATA = null });
    return DATA;
  }

  var ov = null;
  function close(){ if (ov) { ov.remove(); ov = null; document.body.style.overflow = ''; try { speechSynthesis.cancel() } catch (e) {} } }
  function body(html){ if (!ov) return; var b = ov.querySelector('.pp-in'); b.innerHTML = html; ov.scrollTop = 0; return b }
  var top = '<button class="ghost" data-x>✕ Đóng</button>';
  function open(){
    close();
    ov = document.createElement('div'); ov.className = 'pp'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Luyện cặp thanh điệu');
    ov.innerHTML = '<div class="pp-in"><p class="empty">Đang tải…</p></div>';
    document.body.appendChild(ov); document.body.style.overflow = 'hidden';
    ov.addEventListener('click', function(e){
      var t = e.target.closest('[data-x],[data-say]'); if (!t) return;
      if (t.hasAttribute('data-x')) close(); else speak(t.getAttribute('data-say'), t.hasAttribute('data-slow'));
    });
    load().then(menu, function(){ body(top + '<p class="empty">Không tải được bài học. Kiểm tra mạng rồi thử lại nhé.</p>') });
  }
  function menu(d){
    var s = st(), weak = Object.keys(s.miss).filter(function(k){ return s.miss[k] > 0 && d.by[k] }).sort(function(a, b){ return s.miss[b] - s.miss[a] }).slice(0, 4);
    var b = body(top + '<h1 style="margin-top:8px">🎵 Luyện cặp thanh điệu</h1>' +
      '<p class="sub">Nghe một từ hai âm tiết và chọn cặp thanh. Tiếng Trung có 4 thanh và thanh nhẹ, ghép đôi thành 20 cặp. Nghe quen 20 cặp này thì nghe và nói cả câu dễ hơn nhiều.</p>' +
      '<div class="row" style="justify-content:flex-start"><button class="pri" id="tpGo">Bắt đầu ' + N + ' câu</button>' + (s.best != null ? '<span class="sub" style="margin:0;align-self:center">Điểm cao nhất: ' + s.best + '/' + N + '</span>' : '') + '</div>' +
      (weak.length ? '<p>Cặp bạn hay nhầm: ' + weak.map(function(k){ return chip(k) }).join(' ') + '. Câu đố sẽ hỏi các cặp này nhiều hơn.</p>' : '') +
      '<h2>Bảng 20 cặp thanh</h2><p class="sub">Bấm vào từ để nghe. Hàng là thanh của chữ đầu, cột là thanh của chữ sau.</p>' +
      '<div class="pp-tw"><table class="pp-t tp-grid"><thead><tr><th></th>' + [1, 2, 3, 4, 5].map(function(t){ return '<th>' + curve(t) + '<br>' + (t < 5 ? 'Thanh ' + t : 'Thanh nhẹ') + '</th>' }).join('') + '</tr></thead><tbody>' +
      [1, 2, 3, 4].map(function(a){ return '<tr><th>' + curve(a) + '<br>Thanh ' + a + '</th>' + [1, 2, 3, 4, 5].map(function(c){
        var w = (d.by['' + a + c] || [])[0];
        return '<td>' + (w ? '<button class="tp-w" data-say="' + esc(w.h) + '"><span class="zh">' + esc(w.h) + '</span><small>' + colorPy(w.p) + '</small><small class="sub">' + esc(w.v) + '</small></button>' : '<span class="sub">·</span>') + '</td>' }).join('') + '</tr>' }).join('') +
      '</tbody></table></div><p class="note">Hai thanh 3 đứng liền thì chữ đầu đọc thành thanh 2, nên 你好 nǐ hǎo nghe như ní hǎo. Thanh 1, 2, 3, 4 lần lượt là: ' + [1, 2, 3, 4].map(function(t){ return t + ' ' + NAME[t] }).join(', ') + '; thanh nhẹ đọc ngắn và nhẹ.</p>');
    b.querySelector('#tpGo').onclick = function(){ quiz(d) };
  }
  function pick(d){
    var s = st(), keys = Object.keys(d.by), bag = [];
    keys.forEach(function(k){ var n = 1 + Math.min(4, s.miss[k] || 0); for (var i = 0; i < n; i++) bag.push(k) });
    var out = [], used = {};
    for (var g = 0; out.length < N && g < 200; g++) {
      var k = bag[Math.floor(Math.random() * bag.length)], w = shuffle(d.by[k]).find(function(x){ return !used[x.h] });
      if (w) { used[w.h] = 1; out.push(w) }
    }
    return out;
  }
  function choices(t, d){
    var near = Object.keys(d.by).filter(function(k){ return k !== t && (k[0] === t[0] || k[1] === t[1]) });
    var far = Object.keys(d.by).filter(function(k){ return k !== t && near.indexOf(k) < 0 });
    return shuffle([t].concat(shuffle(near).slice(0, 3).concat(shuffle(far)).slice(0, 3)));
  }
  function quiz(d){
    var qs = pick(d), i = 0, score = 0;
    if (qs.length < 4) { body(top + '<p class="empty">Chưa đủ từ để luyện.</p>'); return }
    var show = function(){
      if (i >= qs.length) {
        var s = st(); s.best = Math.max(s.best || 0, score); save(s);
        var b0 = body(top + '<div class="quiz card"><h2 style="margin-top:0">Kết quả: ' + score + '/' + qs.length + '</h2><p>' + (score >= qs.length * .8 ? 'Tai bạn đã nghe thanh rất tốt!' : 'Nghe lại bảng 20 cặp thanh rồi thử lần nữa nhé.') + '</p>' +
          '<div class="row"><button class="pri" id="tpAgain">Làm lại</button><button id="tpMenu">Xem bảng cặp thanh</button></div></div>');
        b0.querySelector('#tpAgain').onclick = function(){ quiz(d) }; b0.querySelector('#tpMenu').onclick = function(){ menu(d) };
        try { if (window.Goal) window.Goal.announce(window.Goal.onStudy({}, today())) } catch (e) {}
        return;
      }
      var w = qs[i], opts = choices(w.t, d);
      var b = body(top + '<div class="quiz"><div class="bar"><i style="width:' + (i / qs.length * 100) + '%"></i></div><p class="sub">Câu ' + (i + 1) + '/' + qs.length + '</p>' +
        '<h2 style="margin-top:0">Từ bạn nghe có cặp thanh nào?</h2>' +
        '<div class="row"><button class="pri" data-say="' + esc(w.h) + '">▶ Nghe</button><button data-say="' + esc(w.h) + '" data-slow>Nghe chậm</button></div>' +
        '<div class="opts">' + opts.map(function(k, j){ return '<button data-o="' + j + '" aria-label="' + label(k) + '">' + chip(k) + '</button>' }).join('') + '</div><div class="fb" id="tpFb"></div></div>');
      speak(w.h);
      b.querySelectorAll('[data-o]').forEach(function(x){ x.onclick = function(){
        var k = opts[+x.getAttribute('data-o')], ok = k === w.t, s = st();
        if (ok) { score++; if (s.miss[w.t]) s.miss[w.t]--; } else s.miss[w.t] = (s.miss[w.t] || 0) + 1;
        save(s);
        b.querySelectorAll('[data-o]').forEach(function(y){ y.disabled = true; if (opts[+y.getAttribute('data-o')] === w.t) y.classList.add('right') }); if (!ok) x.classList.add('wrong');
        b.querySelector('#tpFb').innerHTML = (ok ? '<span class="ok-t">Đúng rồi!</span> ' : '<span class="bad-t">Chưa đúng.</span> ') + '<span class="zh" style="font-size:24px">' + esc(w.h) + '</span> · <span class="py">' + colorPy(w.p) + '</span> · ' + esc(w.v) +
          ' (' + label(w.t) + (w.t === '33' ? ', đọc như thanh 2 + thanh 3' : '') + ')' +
          '<div class="row"><button data-say="' + esc(w.h) + '" data-slow>Nghe lại chậm</button><button class="pri" id="tpNext">Tiếp tục</button></div>';
        if (ok) try { window.funConfetti && window.funConfetti() } catch (e) {}
        var nx = b.querySelector('#tpNext'); nx.onclick = function(){ i++; show() }; nx.focus();
      } });
    };
    show();
  }
  window.openTones = open;

  var css = document.createElement('style');
  css.textContent = '#tpk{margin-top:16px}#tpk h2{margin-top:0}.tpair{display:inline-flex;align-items:center;gap:2px;vertical-align:middle}.tpair b{margin-left:6px;font-size:18px}' +
    '.tc{display:inline-block;vertical-align:middle}.tp-grid{min-width:560px}.tp-grid th,.tp-grid td{text-align:center}.tp-w{min-height:0;padding:6px 8px;display:flex;flex-direction:column;align-items:center;width:100%}' +
    '.tp-w .zh{font-size:22px}.tp-w small{display:block;font-size:13px}' +
    /* màn riêng dùng chung kiểu với Học song song; khai báo lại để chạy cả khi không có tệp kia */
    '.pp{position:fixed;inset:0;z-index:65;background:var(--bg);overflow-y:auto;-webkit-overflow-scrolling:touch}.pp-in{max-width:900px;margin:auto;padding:16px max(4vw,16px) calc(40px + env(safe-area-inset-bottom))}' +
    '.pp-tw{overflow-x:auto;margin:12px 0}.pp-t{width:100%;border-collapse:collapse}.pp-t th,.pp-t td{padding:8px 6px;border-bottom:1px solid var(--line);vertical-align:middle}.pp-t th{font-size:13px;color:var(--mute)}';
  document.head.appendChild(css);

  function place(){
    if (!app.querySelector('.hero') || document.getElementById('tpk')) return;
    var box = document.createElement('section'); box.id = 'tpk'; box.className = 'card';
    box.innerHTML = '<h2>🎵 Luyện cặp thanh điệu</h2><p class="sub">Nghe từ hai âm tiết và chọn cặp thanh, như thanh 2 + thanh 4. Có bảng 20 cặp thanh với từ mẫu để nghe.</p><div class="row" style="justify-content:flex-start"><button class="pri">Luyện ngay</button></div>';
    box.querySelector('button').onclick = open;
    var anchor = document.getElementById('ppk') || document.getElementById('fbk') || document.getElementById('bk');
    if (anchor && anchor.parentNode === app) app.insertBefore(box, anchor); else app.appendChild(box);
  }
  new MutationObserver(place).observe(app, { childList: true });
  place();
  addEventListener('keydown', function(e){ if (e.key === 'Escape' && ov) close() });
})();
