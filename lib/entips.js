/* Chỉ lỗi phát âm theo từng từ, phần tiếng Anh.
   Sau khi máy chấm điểm phần Nói, mỗi từ máy chưa nghe ra (đỏ) hoặc gần đúng (cam) được liệt kê
   kèm phiên âm IPA của từ đó, nút nghe riêng từ đó và mẹo sửa theo lỗi người Việt hay gặp:
   âm cuối, th, sh/ch/j, r, l cuối, s/z cuối, cụm phụ âm, âm /æ/, trọng âm.
   Giới hạn: nhận giọng của trình duyệt chỉ trả về chữ, nên mẹo dựa vào cách viết và phiên âm
   của từ, không đo được từng âm như các app chuyên chấm phát âm. */
(function(){
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c] }) }
  function clean(w){ return String(w).toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z']/g, '') }
  var MAP = null;
  /* phiên âm từng từ: lấy từ các mục có IPA, tách theo khoảng trắng khi số từ khớp */
  function ipaMap(all){
    if (MAP) return MAP; MAP = {};
    (all || []).forEach(function(x){
      if (!x || !x.ipa || !x.w) return;
      var ws = String(x.w).split(/\s+/), ps = String(x.ipa).replace(/^\/|\/$/g, '').split(/\s+/);
      if (ws.length !== ps.length) return;
      ws.forEach(function(w, i){ var k = clean(w); if (k && !MAP[k]) MAP[k] = ps[i] });
    });
    return MAP;
  }
  /* mẹo theo lỗi người Việt hay gặp; tối đa 2 mẹo cho mỗi từ, cái quan trọng trước */
  function tips(word, ipa){
    var w = clean(word), p = ipa || '', out = [];
    var add = function(t){ if (out.length < 2 && out.indexOf(t) < 0) out.push(t) };
    if (/[θð]/.test(p) || (!p && /th/.test(w))) add('Âm "th": đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi ra. Đừng đọc thành "t", "d" hay "s".');
    if (/[ʃʒ]|tʃ|dʒ/.test(p) || (!p && /sh|ch|j|ge$/.test(w))) add('Âm "sh", "ch", "j": tròn môi và đẩy hơi mạnh. "Sh" khác "s", "ch" khác "tr".');
    if (/(z|s)$/.test(p.replace(/[ˈˌː]/g, '')) && /(s|es|'s)$/.test(w) && w.length > 2) add('Nhớ đọc âm /s/ hoặc /z/ ở cuối từ, như tiếng xì nhẹ. Người Việt hay bỏ mất âm này.');
    if (/(t|d|k|g|p|b|v|f|ks|ts|st|nd|nt|ld|ft|pt|kt|dʒ|tʃ)$/.test(p.replace(/[ˈˌː]/g, '')) || (!p && /(t|d|k|ck|g|p|b|ve|f|x|ct|pt|ed)$/.test(w)))
      { var fc = (p.replace(/[ˈˌː]/g, '').match(/[^aeiouəɪʊʌɑɔɛæɜɒ]+$/) || [''])[0];
        add('Đọc rõ phụ âm cuối' + (fc ? ' /' + esc(fc) + '/' : '') + ', đừng nuốt mất. Có thể bật nhẹ hơi ở cuối từ.') }
    if (/^(str|spr|spl|scr|[bcdfgkpt][lr]|s[kmnptlw]|tw|dw|thr)/.test(w)) add('Cụm phụ âm ở đầu từ: đọc liền một hơi, không chèn âm "ơ" vào giữa.');
    if (/[ɹr]/.test(p) || (!p && /r/.test(w))) add('Âm "r" tiếng Anh: cong lưỡi lên nhưng không chạm vòm miệng, không rung như "r" tiếng Việt.');
    if (/l$/.test(p.replace(/[ˈˌː]/g, '')) || (!p && /(l|le)$/.test(w))) add('Âm "l" ở cuối từ: đưa đầu lưỡi chạm lợi trên, đừng bỏ qua.');
    if (/æ/.test(p)) add('Âm /æ/: mở miệng rộng, đọc lai giữa "a" và "e".');
    if (/ˈ/.test(p) && /[aeiouəɪʊʌɑɔɛæ].*ˈ|ˈ.*[aeiouəɪʊʌɑɔɛæ].*[aeiouəɪʊʌɑɔɛæ]/.test(p)) add('Nhấn mạnh và kéo dài âm tiết đứng sau dấu ˈ trong phiên âm, các âm tiết khác đọc nhẹ.');
    if (!out.length) add('Nghe chậm từ này vài lần, đọc theo từng âm rồi ghép lại cho liền.');
    return out;
  }
  /* khung chỉ lỗi dưới kết quả chấm: item {e, ipa}, marks từ grade(), all = mọi từ của phần Anh */
  function box(item, marks, all){
    var words = String(item.e).split(/\s+/), map = ipaMap(all), own = {};
    var ps = String(item.ipa || '').replace(/^\/|\/$/g, '').split(/\s+/);
    if (item.ipa && ps.length === words.length) words.forEach(function(w, i){ own[clean(w)] = ps[i] });
    var bad = [], seen = {};
    words.forEach(function(w, i){
      var k = clean(w); if (!k || seen[k] || marks[i] === 1) return; seen[k] = 1;
      bad.push({ w: w.replace(/[^A-Za-z'’-]/g, ''), ipa: own[k] || map[k] || '', half: marks[i] > 0 });
    });
    if (!bad.length) return '';
    return '<div class="etips card"><b>Từ cần luyện lại</b>' + bad.slice(0, 5).map(function(b){
      return '<div class="etip"><div class="eth"><span class="en ' + (b.half ? 'mid-t' : 'bad-t') + '">' + esc(b.w) + '</span>' + (b.ipa ? ' <span class="ipa" style="display:inline">/' + esc(b.ipa) + '/</span>' : '') +
        ' <button class="spk2" data-say="' + esc(b.w) + '" aria-label="Nghe từ ' + esc(b.w) + '">🔊</button></div>' +
        '<ul>' + tips(b.w, b.ipa).map(function(t){ return '<li>' + t + '</li>' }).join('') + '</ul></div>' }).join('') +
      (bad.length > 5 ? '<p class="sub" style="margin:0">Và ' + (bad.length - 5) + ' từ khác. Luyện các từ trên trước rồi đọc lại cả câu.</p>' : '') +
      '<p class="note" style="margin:6px 0 0">Máy chỉ biết từ nào chưa nghe ra, nên mẹo dựa vào cách viết và phiên âm của từ.</p></div>';
  }
  var css = document.createElement('style');
  css.textContent = '.etips{margin:10px 0;padding:14px 16px}.etip{margin-top:10px}.eth{font-size:20px;font-weight:700}.etip ul{margin:4px 0 0;padding-left:20px;font-size:15px}.etip li{margin:2px 0}' +
    '.spk2{min-height:0;padding:0 6px;border:0;background:transparent;font-size:16px}';
  (document.head || document.documentElement).appendChild(css);
  window.EnTips = { tips: tips, box: box };
})();
