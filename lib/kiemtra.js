/* Kiểm tra trình độ đầu vào và đề thi thử ngắn, dùng chung cho hai phần.
   Mục "📝 Kiểm tra và thi thử" ở trang chính mở một màn riêng:
   - Kiểm tra trình độ: 15 câu chia 3 chặng từ dễ đến khó (5 câu mỗi chặng), dừng sớm nếu chặng đầu sai nhiều.
     Xong thì gợi ý nên bắt đầu từ bài nào, có nút mở bài đó.
   - Đề thi thử: 20 câu trong 10 phút, 4 phần như đề thật (nghe từ, nghe câu, đọc hiểu, điền từ), 5 điểm mỗi câu,
     đạt từ 60/100. Cuối đề xem lại các câu sai. Máy không đọc được thành tiếng thì phần nghe đổi thành đọc.
   Câu hỏi lấy từ data/lessons.json (phần Trung) hoặc data/english.json (phần Anh).
   Kết quả lưu ở localStorage "test.v1": { zh: {place, mock}, en: {place, mock} }. Làm xong một bài tính một lượt học. */
(function(){
  var app = document.getElementById('app'); if (!app) return;
  var EN = document.body.classList.contains('app-en'), PART = EN ? 'en' : 'zh', KEY = 'test.v1';
  var MOCK_N = 20, MOCK_MIN = 10, PASS = 60;
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c] }) }
  function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t } return a }
  function today(){ var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') }
  function isHan(c){ return /[\u3400-\u9fff]/.test(c) }
  function st(){ try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); return o && typeof o === 'object' ? o : {} } catch (e) { return {} } }
  function mine(){ return st()[PART] || {} }
  function put(k, v){ var o = st(); o[PART] = o[PART] || {}; o[PART][k] = v; try { localStorage.setItem(KEY, JSON.stringify(o)) } catch (e) {} }
  function canSpeak(){ return !!(window.speechSynthesis && window.SpeechSynthesisUtterance) }
  function speak(t, slow){
    if (!canSpeak()) return;
    try { var ss = speechSynthesis; ss.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = EN ? 'en-US' : 'zh-CN'; u.rate = slow ? .6 : (EN ? .9 : .85);
      var re = EN ? /^en/i : /^zh/i, v = (ss.getVoices() || []).filter(function(x){ return re.test(x.lang) });
      v = v.filter(function(x){ return EN ? /US/i.test(x.lang) : /CN|Hans|cmn/i.test(x.lang) }).concat(v); if (v[0]) u.voice = v[0]; ss.speak(u) } catch (e) {}
  }
  function studied(){ try { if (window.Goal) window.Goal.announce(window.Goal.onStudy({}, today())) } catch (e) {} }

  /* ---------- dữ liệu ---------- */
  var DATA = null;
  function load(){
    if (DATA) return DATA;
    DATA = fetch(EN ? 'data/english.json' : 'data/lessons.json').then(function(r){ if (!r.ok) throw new Error('data'); return r.json() }).then(build);
    DATA.catch(function(){ DATA = null });
    return DATA;
  }
  function norm(l){ return { id: l.id, title: l.title,
    words: l.words.map(function(w){ return EN ? { k: w.w, show: w.w, sub: w.ipa || '', v: w.v } : { k: w.h, show: w.h, sub: w.p, v: w.v } }),
    sents: (l.sentences || []).map(function(s){ return EN ? { k: s.e, v: s.v } : { k: s.h, p: s.p, v: s.v } }) } }
  function build(d){
    var lv = d.levels.map(function(x){ return { id: x.id, name: x.name, lessons: x.lessons.map(norm) } }), topics = (d.topics || []).map(norm);
    var A, B, C, rec;
    if (!EN) {
      var h1 = lv[0].lessons, h2 = (lv[1] || { lessons: [] }).lessons;
      A = h1.slice(0, 5); B = h1.slice(5); C = h2.concat(topics);
      rec = [
        { id: h1[0] && h1[0].id, name: 'HSK 1, Bài 1', why: 'Bạn nên học từ đầu. Các bài đầu đi chậm, có pinyin và âm Hán Việt cho từng chữ.' },
        { id: h1[5] && h1[5].id, name: 'HSK 1, Bài 6', why: 'Bạn đã nắm các từ cơ bản như chào hỏi, số đếm, gia đình. Có thể bắt đầu từ Bài 6 và ôn nhanh 5 bài đầu bằng thẻ nhớ.' },
        { id: h2[0] ? h2[0].id : (h1[9] && h1[9].id), name: h2[0] ? 'HSK 2, Bài 1' : 'HSK 1, Bài 10', why: 'Bạn đã nắm phần lớn từ HSK 1. Có thể chuyển sang HSK 2 và học thêm các chủ đề mới.' },
        { id: h2[0] ? h2[0].id : (h1[9] && h1[9].id), name: h2[0] ? 'HSK 2, Bài 1' : 'HSK 1, Bài 10', why: 'Bạn làm tốt cả phần khó nhất. Hãy học HSK 2 và các bài đọc, rồi thử đề thi thử để giữ nhịp.' }
      ];
    } else {
      var all = lv.reduce(function(a, x){ return a.concat(x.lessons) }, []);
      A = all.slice(0, 5); B = all.slice(5, 11); C = all.slice(11).concat(topics);
      var first = function(i){ return all[i] || all[all.length - 1] };
      rec = [
        { id: first(0).id, name: first(0).title, why: 'Bạn nên học từ đầu, bắt đầu với các câu chào hỏi và giới thiệu bản thân.' },
        { id: first(5).id, name: first(5).title, why: 'Bạn đã nắm các từ đời sống cơ bản. Có thể bắt đầu từ bài này và ôn nhanh các bài trước bằng thẻ nhớ.' },
        { id: first(11).id, name: first(11).title, why: 'Bạn đã khá vững phần giao tiếp hằng ngày. Có thể học các bài ra ngoài, công việc và các chủ đề mới.' },
        { id: first(11).id, name: first(11).title, why: 'Bạn làm tốt cả phần khó nhất. Hãy học các chủ đề mới và thử đề thi thử để giữ nhịp.' }
      ];
    }
    var words = function(ls){ var seen = {}, out = []; ls.forEach(function(l){ l.words.forEach(function(w){ if (!seen[w.k] && w.v) { seen[w.k] = 1; out.push(w) } }) }); return out };
    var sents = function(ls){ var seen = {}, out = []; ls.forEach(function(l){ l.sents.forEach(function(s){ if (!seen[s.k] && s.v) { seen[s.k] = 1; out.push(s) } }) }); return out };
    var stages = [A, B, C].map(function(ls){ return { words: words(ls), sents: sents(ls) } });
    var core = EN ? lv.reduce(function(a, x){ return a.concat(x.lessons) }, []) : lv[0].lessons;
    return { stages: stages, rec: rec, allWords: words(lv.reduce(function(a, x){ return a.concat(x.lessons) }, []).concat(topics)),
      mock: { words: words(core), sents: sents(core), name: EN ? 'giao tiếp cơ bản' : 'HSK 1' } };
  }

  /* ---------- câu hỏi ---------- */
  function distract(pool, right, n, key){ var used = {}; used[key(right)] = 1; return shuffle(pool).filter(function(x){ var k = key(x); if (used[k]) return false; used[k] = 1; return true }).slice(0, n) }
  function qMeaning(w, pool){ var o = shuffle([w].concat(distract(pool, w, 3, function(x){ return x.v }))); return { kind: 'read', ask: 'Từ này nghĩa là gì?', big: w.show, sub: '', opts: o.map(function(x){ return x.v }), ans: o.indexOf(w), note: w.show + (w.sub ? ' · ' + w.sub : '') + ' · ' + w.v } }
  function qWord(w, pool){ var o = shuffle([w].concat(distract(pool, w, 3, function(x){ return x.k }))); return { kind: 'word', ask: 'Chọn từ có nghĩa là:', big: w.v, small: true, opts: o.map(function(x){ return x.show }), big2: true, ans: o.indexOf(w), note: w.show + (w.sub ? ' · ' + w.sub : '') + ' · ' + w.v } }
  function qSent(s, pool){ var o = shuffle([s].concat(distract(pool, s, 3, function(x){ return x.v }))); return { kind: 'read', ask: 'Câu này nghĩa là gì?', big: s.k, sent: true, opts: o.map(function(x){ return x.v }), ans: o.indexOf(s), note: s.k + ' · ' + s.v } }
  function qListenWord(w, pool){ var q = qWord(w, pool); q.kind = 'listen'; q.say = w.k; q.ask = 'Nghe và chọn từ bạn nghe thấy'; q.big = ''; return q }
  function qListenSent(s, pool){ var q = qSent(s, pool); q.kind = 'listen'; q.say = s.k; q.ask = 'Nghe câu và chọn nghĩa đúng'; q.big = ''; return q }
  /* điền từ: bỏ một từ của bài ra khỏi câu mẫu */
  function blanks(sents, words){
    var out = [];
    sents.forEach(function(s){
      var cands = words.filter(function(w){
        if (EN) return w.k.indexOf(' ') < 0 && w.k.length > 2 && new RegExp('\\b' + w.k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i').test(s.k);
        var n = Array.from(w.k).filter(isHan).length; return n >= 1 && n === Array.from(w.k).length && s.k.indexOf(w.k) >= 0 && Array.from(s.k).filter(isHan).length > n + 1;
      }).sort(function(a, b){ return b.k.length - a.k.length });
      if (cands[0]) out.push({ s: s, w: cands[0] });
    });
    return out;
  }
  function qBlank(b, pool){
    var re = EN ? new RegExp('\\b' + b.w.k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i') : null;
    var text = EN ? b.s.k.replace(re, '_____') : b.s.k.replace(b.w.k, '＿＿');
    var sameLen = pool.filter(function(x){ return EN ? x.k.indexOf(' ') < 0 : Array.from(x.k).length === Array.from(b.w.k).length });
    var o = shuffle([b.w].concat(distract(sameLen.length > 6 ? sameLen : pool, b.w, 3, function(x){ return x.k })));
    return { kind: 'blank', ask: 'Chọn từ điền vào chỗ trống', big: text, sent: true, sub: b.s.v, opts: o.map(function(x){ return x.show }), big2: true, ans: o.indexOf(b.w), note: b.s.k + ' · ' + b.s.v };
  }

  /* ---------- màn riêng ---------- */
  var ov = null, timer = 0;
  function close(){ clearInterval(timer); if (ov) { ov.remove(); ov = null; document.body.style.overflow = ''; try { speechSynthesis.cancel() } catch (e) {} } }
  function body(html){ if (!ov) return null; var b = ov.querySelector('.pp-in'); b.innerHTML = html; ov.scrollTop = 0; return b }
  var top = '<button class="ghost" data-x>✕ Đóng</button>';
  function open(what){
    close();
    ov = document.createElement('div'); ov.className = 'pp'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Kiểm tra và thi thử');
    ov.innerHTML = '<div class="pp-in"><p class="empty">Đang tải…</p></div>';
    document.body.appendChild(ov); document.body.style.overflow = 'hidden';
    ov.addEventListener('click', function(e){ var t = e.target.closest('[data-x],[data-say]'); if (!t) return; if (t.hasAttribute('data-x')) close(); else speak(t.getAttribute('data-say'), t.hasAttribute('data-slow')) });
    load().then(function(d){ if (what === 'place') place(d); else if (what === 'mock') mock(d); else menu(d) }, function(){ body(top + '<p class="empty">Không tải được bài học. Kiểm tra mạng rồi thử lại nhé.</p>') });
  }
  function menu(d){
    var m = mine(), p = m.place, k = m.mock;
    var b = body(top + '<h1 style="margin-top:8px">📝 Kiểm tra và thi thử</h1>' +
      '<div class="card kt-c"><h2>Kiểm tra trình độ</h2><p class="sub">15 câu, từ dễ đến khó, khoảng 3 phút. Xong mình gợi ý bạn nên bắt đầu từ bài nào.</p>' +
      (p ? '<p>Lần trước (' + esc(p.d) + '): nên bắt đầu từ <b>' + esc(p.name) + '</b>.</p>' : '') + '<button class="pri" id="ktP">Làm bài kiểm tra</button></div>' +
      '<div class="card kt-c"><h2>Đề thi thử ' + esc(d.mock.name) + '</h2><p class="sub">' + MOCK_N + ' câu trong ' + MOCK_MIN + ' phút, gồm nghe từ, nghe câu, đọc hiểu và điền từ. Mỗi câu 5 điểm, đạt từ ' + PASS + '/100.</p>' +
      (k ? '<p>Điểm cao nhất: <b>' + k.best + '/100</b>, lần gần nhất ' + k.last + '/100 (' + esc(k.d) + ').</p>' : '') + '<button class="pri" id="ktM">Làm đề thi thử</button></div>');
    b.querySelector('#ktP').onclick = function(){ place(d) }; b.querySelector('#ktM').onclick = function(){ mock(d) };
  }
  /* một lượt câu hỏi; done(kết quả từng câu) */
  function run(qs, head, done, opt){
    var i = 0, res = [], endAt = opt && opt.minutes ? Date.now() + opt.minutes * 60000 : 0;
    clearInterval(timer);
    var finish = function(){ clearInterval(timer); for (var j = res.length; j < qs.length; j++) res.push({ q: qs[j], ok: false, skip: true }); done(res) };
    if (endAt) timer = setInterval(function(){ var el = ov && ov.querySelector('#ktT'); var left = Math.max(0, endAt - Date.now()); if (el) el.textContent = Math.floor(left / 60000) + ':' + String(Math.floor(left / 1000) % 60).padStart(2, '0'); if (!left) finish() }, 500);
    var show = function(){
      if (opt && opt.stop && opt.stop(res)) { done(res); return }
      if (i >= qs.length) { finish(); return }
      var q = qs[i]; ov.__q = q; // để thử tự động biết đáp án
      var b = body(top + '<div class="quiz"><div class="bar"><i style="width:' + (i / qs.length * 100) + '%"></i></div><p class="sub">' + head(i, q) + ' · Câu ' + (i + 1) + '/' + qs.length + (endAt ? ' · ⏱ <span id="ktT">' + opt.minutes + ':00</span>' : '') + '</p>' +
        '<h2 style="margin-top:0">' + esc(q.ask) + '</h2>' +
        (q.kind === 'listen' ? '<div class="row"><button class="pri" data-say="' + esc(q.say) + '">▶ Nghe</button><button data-say="' + esc(q.say) + '" data-slow>Nghe chậm</button></div>' : '') +
        (q.big ? '<p class="kt-big ' + (q.small ? '' : (EN ? 'en' : 'zh')) + (q.sent ? ' kt-s' : '') + '">' + esc(q.big) + '</p>' : '') + (q.kind === 'blank' && q.sub ? '<p class="sub">' + esc(q.sub) + '</p>' : '') +
        '<div class="opts">' + q.opts.map(function(o, j){ return '<button data-o="' + j + '" class="' + (q.big2 && !EN ? 'zh kt-o' : '') + '">' + esc(o) + '</button>' }).join('') + '</div><div class="fb" id="ktFb"></div></div>');
      if (q.kind === 'listen') speak(q.say);
      b.querySelectorAll('[data-o]').forEach(function(x){ x.onclick = function(){
        var j = +x.getAttribute('data-o'), ok = j === q.ans; res.push({ q: q, ok: ok, pick: j });
        if (opt && opt.quiet) { i++; show(); return }
        b.querySelectorAll('[data-o]').forEach(function(y){ y.disabled = true; if (+y.getAttribute('data-o') === q.ans) y.classList.add('right') }); if (!ok) x.classList.add('wrong');
        b.querySelector('#ktFb').innerHTML = (ok ? '<span class="ok-t">Đúng rồi!</span> ' : '<span class="bad-t">Chưa đúng.</span> ') + esc(q.note) + '<div class="row"><button class="pri" id="ktN">Tiếp tục</button></div>';
        var nx = b.querySelector('#ktN'); nx.onclick = function(){ i++; show() }; nx.focus();
      } });
    };
    show();
  }
  function place(d){
    var qs = [], names = ['Chặng 1: cơ bản', 'Chặng 2: sơ cấp', 'Chặng 3: khó hơn'];
    d.stages.forEach(function(sg, k){
      var ws = shuffle(sg.words), ss = shuffle(sg.sents), pool = sg.words.length >= 8 ? sg.words : d.allWords, spool = sg.sents.length >= 4 ? sg.sents : ss;
      var kinds = k === 0 ? ['m', 'm', 'w', 'm', 'w'] : k === 1 ? ['m', 'w', 'm', 's', 'w'] : ['m', 'w', 's', 'm', 's'];
      kinds.forEach(function(t, j){
        if (t === 's' && ss.length) qs.push(qSent(ss.pop(), spool)); else { var w = ws.pop(); if (!w) return; qs.push(t === 'w' ? qWord(w, pool) : qMeaning(w, pool)) }
        qs[qs.length - 1].stage = k;
      });
    });
    run(qs, function(i, q){ return names[q.stage] }, function(res){
      var sc = [0, 0, 0], n = [0, 0, 0]; res.forEach(function(r){ if (r.skip) return; n[r.q.stage]++; if (r.ok) sc[r.q.stage]++ });
      var lvl = n[0] && sc[0] < 4 ? 0 : sc[1] < 4 ? 1 : sc[2] < 4 ? 2 : 3, r = d.rec[lvl];
      put('place', { d: today(), lv: lvl, name: r.name, id: r.id, score: sc[0] + sc[1] + sc[2] });
      studied();
      var b = body(top + '<div class="quiz card"><h2 style="margin-top:0">Nên bắt đầu từ: ' + esc(r.name) + '</h2><p>' + esc(r.why) + '</p>' +
        '<p class="sub">' + names.map(function(nm, k){ return nm + ': ' + (n[k] ? sc[k] + '/' + n[k] : 'chưa làm') }).join(' · ') + '</p>' +
        '<div class="row"><button class="pri" id="ktGo">Mở ' + esc(r.name) + '</button><button id="ktBack">Về mục kiểm tra</button></div></div>');
      b.querySelector('#ktGo').onclick = function(){ close(); location.hash = 'bai-' + r.id };
      b.querySelector('#ktBack').onclick = function(){ menu(d) };
    }, { quiet: true, stop: function(res){ var a = res.filter(function(r){ return r.q.stage === 0 }); return a.length === 5 && a.filter(function(r){ return r.ok }).length <= 2 } });
  }
  function mock(d){
    var m = d.mock, ws = shuffle(m.words), pool = m.words, sp = m.sents, ss = shuffle(m.sents), listen = canSpeak();
    var bl = shuffle(blanks(m.sents, m.words)), qs = [], take = function(){ return ws.pop() };
    var parts = [listen ? 'Phần 1: Nghe từ' : 'Phần 1: Đọc từ', listen ? 'Phần 2: Nghe câu' : 'Phần 2: Đọc câu', 'Phần 3: Đọc hiểu', 'Phần 4: Điền từ'];
    for (var i = 0; i < 5; i++) { var w1 = take(); if (w1) { var q1 = listen ? qListenWord(w1, pool) : qWord(w1, pool); q1.part = 0; qs.push(q1) } }
    for (i = 0; i < 5; i++) { var s1 = ss.pop(); if (s1) { var q2 = listen ? qListenSent(s1, sp) : qSent(s1, sp); q2.part = 1; qs.push(q2) } }
    for (i = 0; i < 5; i++) { var w3 = take(); if (w3) { var q3 = qMeaning(w3, pool); q3.part = 2; qs.push(q3) } }
    for (i = 0; i < 5; i++) { var b4 = bl.pop(), q4 = null; if (b4) q4 = qBlank(b4, pool); else { var w4 = take(); if (w4) q4 = qMeaning(w4, pool) } if (q4) { q4.part = 3; qs.push(q4) } }
    var b0 = body(top + '<div class="quiz card"><h2 style="margin-top:0">Đề thi thử ' + esc(m.name) + '</h2><p>' + qs.length + ' câu trong ' + MOCK_MIN + ' phút, không hiện đáp án cho tới khi nộp bài. Mỗi câu 5 điểm, đạt từ ' + PASS + '/100.</p>' +
      (listen ? '<p class="sub">Phần nghe cần bật tiếng. Mỗi câu nghe lại được.</p>' : '<p class="sub">Máy này không đọc được thành tiếng, nên phần nghe đổi thành đọc.</p>') + '<div class="row"><button class="pri" id="ktStart">Bắt đầu</button></div></div>');
    b0.querySelector('#ktStart').onclick = function(){
      run(qs, function(i, q){ return parts[q.part] }, function(res){
        var ok = res.filter(function(r){ return r.ok }).length, score = Math.round(ok / qs.length * 100), old = mine().mock || {};
        put('mock', { d: today(), last: score, best: Math.max(old.best || 0, score) });
        studied();
        var wrong = res.filter(function(r){ return !r.ok });
        var b = body(top + '<div class="quiz card"><h2 style="margin-top:0">' + (score >= PASS ? '🎉 Đạt: ' : 'Chưa đạt: ') + score + '/100</h2>' +
          '<p>' + parts.map(function(nm, k){ var rs = res.filter(function(r){ return r.q.part === k }); return nm + ': ' + rs.filter(function(r){ return r.ok }).length + '/' + rs.length }).join(' · ') + '</p>' +
          '<p>' + (score >= PASS ? 'Bạn đã qua mức đạt. Làm lại vài lần để điểm chắc hơn nhé.' : 'Cần ' + PASS + ' điểm để đạt. Ôn lại các câu sai dưới đây bằng thẻ nhớ rồi thử lại nhé.') + '</p>' +
          '<div class="row"><button class="pri" id="ktAgain">Làm đề khác</button><button id="ktBack">Về mục kiểm tra</button></div></div>' +
          (wrong.length ? '<h2>Các câu sai (' + wrong.length + ')</h2><div class="kt-w">' + wrong.map(function(r){ return '<div class="card"><p class="sub" style="margin:0">' + esc(parts[r.q.part]) + (r.skip ? ' · chưa làm kịp' : '') + '</p><p style="margin:6px 0">' + (r.q.say ? '<button class="spk-t" data-say="' + esc(r.q.say) + '">▶</button> ' : '') + esc(r.q.note) + '</p>' +
            (r.skip ? '' : '<p class="sub" style="margin:0">Bạn chọn: ' + esc(r.q.opts[r.pick]) + ' · Đáp án: ' + esc(r.q.opts[r.q.ans]) + '</p>') + '</div>' }).join('') + '</div>' : ''));
        if (score >= PASS) try { window.funConfetti && window.funConfetti() } catch (e) {}
        b.querySelector('#ktAgain').onclick = function(){ mock(d) }; b.querySelector('#ktBack').onclick = function(){ menu(d) };
      }, { quiet: true, minutes: MOCK_MIN });
    };
  }
  window.openTest = open;

  var css = document.createElement('style');
  css.textContent = '#ktk{margin-top:16px}#ktk h2{margin-top:0}.kt-c{margin:14px 0}.kt-c h2{margin-top:0}.kt-big{font-size:40px;margin:10px 0;line-height:1.3}.kt-big.kt-s{font-size:24px}.kt-big:not(.zh):not(.en){font-size:22px}' +
    '.kt-o{font-size:24px}.kt-w .card{padding:12px 14px;margin:8px 0;text-align:left}.spk-t{min-height:0;padding:2px 10px}' +
    '.pp{position:fixed;inset:0;z-index:65;background:var(--bg);overflow-y:auto;-webkit-overflow-scrolling:touch}.pp-in{max-width:900px;margin:auto;padding:16px max(4vw,16px) calc(40px + env(safe-area-inset-bottom))}';
  document.head.appendChild(css);

  function place0(){
    if (!app.querySelector('.hero') || document.getElementById('ktk')) return;
    var m = mine(), box = document.createElement('section'); box.id = 'ktk'; box.className = 'card';
    box.innerHTML = '<h2>📝 Kiểm tra và thi thử</h2><p class="sub">Kiểm tra trình độ 15 câu để biết nên bắt đầu từ bài nào, hoặc làm đề thi thử 20 câu trong 10 phút.' +
      (m.place ? ' Lần kiểm tra trước gợi ý bắt đầu từ ' + esc(m.place.name) + '.' : '') + (m.mock ? ' Điểm thi thử cao nhất: ' + m.mock.best + '/100.' : '') + '</p>' +
      '<div class="row" style="justify-content:flex-start"><button class="pri" data-k="place">Kiểm tra trình độ</button><button data-k="mock">⏱ Đề thi thử</button></div>';
    box.querySelectorAll('[data-k]').forEach(function(b){ b.onclick = function(){ open(b.getAttribute('data-k')) } });
    var anchor = document.getElementById('tpk') || document.getElementById('ppk') || document.getElementById('fbk') || document.getElementById('bk');
    if (anchor && anchor.parentNode === app) app.insertBefore(box, anchor); else app.appendChild(box);
  }
  new MutationObserver(place0).observe(app, { childList: true });
  place0();
  addEventListener('keydown', function(e){ if (e.key === 'Escape' && ov) close() });
})();
