/* Thống kê lượt mở app ẩn danh: chỉ gửi thông tin thiết bị (loại máy, hệ điều hành,
   trình duyệt, màn hình, ngôn ngữ, múi giờ) qua email cho chủ app, tối đa 1 lần/máy/ngày.
   Không gửi tên, không gửi tiến độ học, không đọc gì khác trên máy. */
(function(){
  var KEY = '4904fa93-76f1-472a-84aa-f7d3641da367'; // khóa từ web3forms.com (khóa công khai, an toàn để nằm trong mã)
  if (!KEY || KEY.indexOf('WEB3FORMS') === 0) return;
  if (location.protocol !== 'https:') return; // bỏ qua khi chạy thử trên máy
  var LS = 'visit.v1', st = {};
  try { st = JSON.parse(localStorage.getItem(LS) || '{}') } catch (e) {}
  var today = new Date().toISOString().slice(0, 10);
  if (st.last === today) return;
  if (!st.id) st.id = Math.random().toString(36).slice(2, 8).toUpperCase();
  var first = !st.last;
  var ua = navigator.userAgent || '';
  function os(){
    if (/iPhone/.test(ua)) return 'iPhone (iOS ' + ((ua.match(/OS (\d+[_\d]*)/)||[])[1]||'').replace(/_/g,'.') + ')';
    if (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'iPad';
    var a = ua.match(/Android (\d+(\.\d+)?)/); if (a) return 'Android ' + a[1];
    if (/Windows NT 10/.test(ua)) return 'Windows 10/11';
    if (/Windows/.test(ua)) return 'Windows';
    if (/Mac OS X/.test(ua)) return 'macOS';
    if (/CrOS/.test(ua)) return 'ChromeOS';
    if (/Linux/.test(ua)) return 'Linux';
    return 'Không rõ';
  }
  function browser(){
    var m;
    if ((m = ua.match(/Zalo\/?([\d.]*)/i))) return 'Zalo (trình duyệt trong app)';
    if (/FBAN|FBAV/.test(ua)) return 'Facebook (trình duyệt trong app)';
    if ((m = ua.match(/coc_coc_browser\/(\d+)/))) return 'Cốc Cốc ' + m[1];
    if ((m = ua.match(/Edg[A-Z]*\/(\d+)/))) return 'Edge ' + m[1];
    if ((m = ua.match(/SamsungBrowser\/(\d+)/))) return 'Samsung Internet ' + m[1];
    if ((m = ua.match(/(?:OPR|Opera)\/(\d+)/))) return 'Opera ' + m[1];
    if ((m = ua.match(/(?:Firefox|FxiOS)\/(\d+)/))) return 'Firefox ' + m[1];
    if ((m = ua.match(/(?:Chrome|CriOS)\/(\d+)/))) return 'Chrome ' + m[1];
    if ((m = ua.match(/Version\/(\d+).*Safari/))) return 'Safari ' + m[1];
    return 'Không rõ';
  }
  function kind(){
    if (/iPad|Tablet/.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua)) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'Máy tính bảng';
    if (/Mobi|iPhone|Android/.test(ua)) return 'Điện thoại';
    return 'Máy tính';
  }
  function send(model){
    var page = /en\.html/.test(location.pathname) ? 'Tiếng Anh' : 'Tiếng Trung';
    var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone } catch (e) {}
    var d = {
      access_key: KEY,
      subject: (first ? 'Máy MỚI mở app: ' : 'Máy quay lại app: ') + kind() + ' · ' + os(),
      from_name: 'App học tiếng',
      'Mã máy (ngẫu nhiên)': st.id + (first ? ' (lần đầu)' : ''),
      'Loại thiết bị': kind(),
      'Tên máy': model || 'Không rõ (trình duyệt không cho biết)',
      'Hệ điều hành': os(),
      'Trình duyệt': browser(),
      'Màn hình': screen.width + '×' + screen.height,
      'Ngôn ngữ': navigator.language || '',
      'Múi giờ': tz,
      'Trang mở': page,
      'Thời gian (giờ máy)': new Date().toLocaleString('vi-VN')
    };
    fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(d), keepalive: true
    }).then(function(r){ if (r.ok) { st.last = today; try { localStorage.setItem(LS, JSON.stringify(st)) } catch (e) {} } }).catch(function(){});
  }
  var uad = navigator.userAgentData;
  if (uad && uad.getHighEntropyValues) {
    uad.getHighEntropyValues(['model']).then(function(v){ send(v.model) }, function(){ send('') });
  } else send('');
})();
