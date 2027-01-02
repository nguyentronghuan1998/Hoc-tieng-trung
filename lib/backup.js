/* Sao lưu và khôi phục tiến độ học, dùng chung cho phần Trung và phần Anh.
   Một file sao lưu chứa tiến độ của cả hai phần (hanngu.v1, eng.v1), các bài tạo từ ảnh (hanngu.my)
   chuỗi ngày chung (days.v1), kết quả luyện cặp thanh (tones.v1) kết quả kiểm tra, thi thử (test.v1) và nhiệm vụ, huy hiệu (quests.v1).
   Thêm mục "Sao lưu tiến độ" ở cuối trang chính. Khi khôi phục, tiến độ cũ trên máy được giữ lại
   để có thể quay lại, rồi trang tải lại để app đọc tiến độ mới. */
(function(){
  var app = document.getElementById('app'); if (!app) return;
  var KEYS = ['hanngu.v1', 'eng.v1', 'hanngu.my', 'days.v1', 'tones.v1', 'test.v1', 'quests.v1'];
  var META = 'backup.v1', UNDO = 'backup.undo', APP = 'hoc-tieng', MAX = 5 * 1024 * 1024;
  function get(k){ try { return localStorage.getItem(k) } catch (e) { return null } }
  function set(k, v){ try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); return true } catch (e) { return false } }
  function meta(){ try { return JSON.parse(get(META) || '{}') } catch (e) { return {} } }
  function parse(s){ try { return JSON.parse(s) } catch (e) { return null } }
  function pad(n){ return (n < 10 ? '0' : '') + n }
  function stamp(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) }
  function viDate(iso){ var d = new Date(iso); return isNaN(d) ? '' : pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() }

  /* Tóm tắt để người học biết file chứa gì */
  function count(v){ return v && v.srs && typeof v.srs === 'object' ? Object.keys(v.srs).length : 0 }
  function summary(data){
    var zh = count(data['hanngu.v1']), en = count(data['eng.v1']), my = Array.isArray(data['hanngu.my']) ? data['hanngu.my'].length : 0;
    var p = ['tiếng Trung ' + zh + ' từ', 'tiếng Anh ' + en + ' từ'];
    if (my) p.push(my + ' bài tạo từ ảnh');
    return p.join(', ');
  }
  function current(){ var d = {}; KEYS.forEach(function(k){ var v = parse(get(k)); if (v != null) d[k] = v }); return d }
  function valid(k, v){
    if (k === 'hanngu.my') return Array.isArray(v);
    return v && typeof v === 'object' && !Array.isArray(v) && (!v.srs || typeof v.srs === 'object') && (!v.les || typeof v.les === 'object');
  }

  function toast(msg){
    var t = document.querySelector('.pwa-toast');
    if (!t) { t = document.createElement('div'); t.className = 'pwa-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t) }
    t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function(){ t.hidden = true }, 4500);
  }

  function exportFile(){
    var data = current();
    var body = JSON.stringify({ app: APP, v: 1, at: new Date().toISOString(), data: data });
    var name = 'hoc-tieng-sao-luu-' + stamp(new Date()) + '.json';
    function done(){ var m = meta(); m.last = new Date().toISOString(); set(META, JSON.stringify(m)); render(); toast('Đã tạo file sao lưu: ' + summary(data) + '.') }
    var file = null;
    try { file = new File([body], name, { type: 'application/json' }) } catch (e) {}
    var touch = matchMedia('(pointer: coarse)').matches;
    if (file && touch && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: 'Sao lưu tiến độ học' }).then(done, function(e){
        if (e && e.name === 'AbortError') return; download(body, name); done();
      });
    } else { download(body, name); done() }
  }
  function download(body, name){
    var url = URL.createObjectURL(new Blob([body], { type: 'application/json' }));
    var a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(url) }, 10000);
  }

  function importFile(f){
    if (!f) return;
    if (f.size > MAX) { toast('File quá lớn, không phải file sao lưu của app.'); return }
    var r = new FileReader();
    r.onerror = function(){ toast('Không đọc được file.') };
    r.onload = function(){
      var o = parse(r.result);
      if (!o || o.app !== APP || !o.data || typeof o.data !== 'object') { toast('File này không phải file sao lưu của app.'); return }
      var data = {}; KEYS.forEach(function(k){ if (k in o.data && valid(k, o.data[k])) data[k] = o.data[k] });
      if (!Object.keys(data).length) { toast('File sao lưu không có tiến độ nào.'); return }
      var when = viDate(o.at);
      if (!confirm('File sao lưu' + (when ? ' ngày ' + when : '') + ' có: ' + summary(data) + '.\n\nTiến độ đang có trên máy này (' + summary(current()) + ') sẽ được thay bằng file này. Bạn vẫn quay lại được bản hiện tại nếu cần.\n\nKhôi phục?')) return;
      var prev = {}; KEYS.forEach(function(k){ prev[k] = get(k) });
      if (!set(UNDO, JSON.stringify({ at: new Date().toISOString(), data: prev }))) { toast('Máy hết chỗ lưu, chưa khôi phục được.'); return }
      var ok = true; KEYS.forEach(function(k){ if (k in data) ok = set(k, JSON.stringify(data[k])) && ok });
      if (!('days.v1' in data)) set('days.v1', null); // file cũ: chuỗi chung sẽ được gộp lại từ tiến độ vừa khôi phục
      if (!ok) { KEYS.forEach(function(k){ set(k, prev[k]) }); toast('Máy hết chỗ lưu, chưa khôi phục được.'); return }
      var m = meta(); m.restored = 1; set(META, JSON.stringify(m));
      location.reload();
    };
    r.readAsText(f);
  }

  function undo(){
    var u = parse(get(UNDO)); if (!u || !u.data) return;
    if (!confirm('Quay lại tiến độ trước lần khôi phục ngày ' + viDate(u.at) + '?')) return;
    KEYS.forEach(function(k){ set(k, u.data[k]) });
    set(UNDO, null); location.reload();
  }

  var css = document.createElement('style');
  css.textContent = '#bk{margin-top:32px}#bk h2{margin-top:0}#bk .row{justify-content:flex-start}#bk small{display:block;color:var(--mute)}';
  document.head.appendChild(css);

  function render(){
    var box = document.getElementById('bk'); if (!box) return;
    var m = meta(), u = parse(get(UNDO));
    var last = m.last ? 'Lần sao lưu gần nhất: ' + viDate(m.last) + '.' : 'Bạn chưa sao lưu lần nào.';
    box.innerHTML = '<h2>💾 Sao lưu tiến độ</h2>' +
      '<p class="sub">Tiến độ chỉ lưu trên trình duyệt này. Đổi máy, xóa dữ liệu trình duyệt hay mở app trong Zalo, Facebook là có thể mất. Tải file sao lưu về (một file cho cả tiếng Trung và tiếng Anh), rồi khôi phục ở máy khác khi cần.</p>' +
      '<div class="row"><button class="pri" data-bk="out">⬇️ Tải file sao lưu</button><button data-bk="in">⬆️ Khôi phục từ file</button>' +
      (u && u.data ? '<button class="ghost" data-bk="undo">↩️ Quay lại bản trước khi khôi phục</button>' : '') + '</div>' +
      '<small>' + last + '</small><input type="file" accept=".json,application/json" hidden>';
    var inp = box.querySelector('input');
    box.querySelector('[data-bk=out]').onclick = exportFile;
    box.querySelector('[data-bk=in]').onclick = function(){ inp.value = ''; inp.click() };
    inp.onchange = function(){ importFile(inp.files && inp.files[0]) };
    var ub = box.querySelector('[data-bk=undo]'); if (ub) ub.onclick = undo;
  }

  function place(){
    if (!app.querySelector('.hero') || document.getElementById('bk')) return;
    var box = document.createElement('section'); box.id = 'bk'; box.className = 'card';
    app.appendChild(box); render();
  }
  new MutationObserver(place).observe(app, { childList: true });
  place();

  var m0 = meta();
  if (m0.restored) { delete m0.restored; set(META, JSON.stringify(m0)); setTimeout(function(){ toast('Đã khôi phục tiến độ: ' + summary(current()) + '.') }, 600) }
})();
