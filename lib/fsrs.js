/* Lịch ôn thẻ nhớ theo thuật toán FSRS (bản 4.5, tham số mặc định), dùng chung cho hai phần.
   Thay cho khoảng cố định 1, 2, 4, 7, 15, 30, 60 ngày trước đây: mỗi thẻ có độ ổn định s
   (số ngày mà khả năng còn nhớ giảm xuống 90%) và độ khó df (1 đến 10), cập nhật sau mỗi lần chấm.
   Thẻ cũ (chỉ có b và d) được chuyển dần: lần chấm đầu lấy khoảng cũ làm độ ổn định ban đầu.
   Chấm của app: 0 = Quên, 1 = Khó, 2 = Nhớ (tương ứng Again, Hard, Good của FSRS).
   Thẻ vẫn giữ d (ngày đến hạn) và b (số lần nhớ liền nhau), nên phần còn lại của app không đổi.
   Công thức và tham số mặc định theo dự án mã nguồn mở open-spaced-repetition (FSRS-4.5). */
(function(){
  var W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
  var DECAY = -0.5, FACTOR = 19 / 81, RET = 0.9, MAXI = 365, OLD = [1, 2, 4, 7, 15, 30, 60];
  function dnum(s){ var p = String(s).split('-'); return Date.UTC(+p[0], p[1] - 1, +p[2]) / 864e5 }
  function ymd(n){ var d = new Date(n * 864e5); return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0') }
  function addDays(t, n){ return ymd(dnum(t) + n) }
  function clamp(x, a, b){ return Math.min(b, Math.max(a, x)) }
  function R(t, s){ return Math.pow(1 + FACTOR * t / s, DECAY) }
  function ivl(s){ return clamp(Math.round(s / FACTOR * (Math.pow(RET, 1 / DECAY) - 1)), 1, MAXI) }
  function d0(G){ return clamp(W[4] - (G - 3) * W[5], 1, 10) }
  /* thẻ cũ chưa có s: lấy khoảng của bậc trước làm độ ổn định, ngày ôn trước = hạn trừ khoảng đó */
  function upgrade(c, t){
    if (!c || typeof c.s === 'number') return c;
    var b = c.b || 0, gap = b > 0 ? OLD[Math.min(b - 1, OLD.length - 1)] : 0;
    if (!b) return c;
    return { b: b, d: c.d, s: gap, df: 5, lr: c.d ? addDays(c.d, -gap) : t };
  }
  function next(c, g, t){
    var G = g === 0 ? 1 : g === 1 ? 2 : 3;
    c = upgrade(c, t);
    if (!c || typeof c.s !== 'number') {
      var s0 = W[G - 1], n = { s: s0, df: d0(G), lr: t, b: G === 1 ? 0 : 1, r: 1, l: G === 1 ? 1 : 0 };
      n.d = G === 1 ? t : G === 2 ? addDays(t, 1) : addDays(t, ivl(s0));
      return n;
    }
    var el = Math.max(0, dnum(t) - dnum(c.lr || t)), r = R(el, c.s), s, df;
    df = c.df - W[6] * (G - 3); df = clamp(W[7] * d0(3) + (1 - W[7]) * df, 1, 10);
    if (G === 1) s = W[11] * Math.pow(df, -W[12]) * (Math.pow(c.s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r));
    else s = c.s * (Math.exp(W[8]) * (11 - df) * Math.pow(c.s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * (G === 2 ? W[15] : 1) + 1);
    s = clamp(s, 0.1, 36500);
    if (G === 1) s = Math.min(s, c.s); // quên thì không ổn định hơn trước
    var n2 = { s: s, df: df, lr: t, b: G === 1 ? 0 : (c.b || 0) + 1, r: (c.r || 0) + 1, l: (c.l || 0) + (G === 1 ? 1 : 0) };
    n2.d = G === 1 ? t : addDays(t, G === 2 ? Math.max(1, Math.min(ivl(s), ivl(c.s))) : Math.max(ivl(s), 1));
    return n2;
  }
  /* khả năng còn nhớ hôm nay (0 đến 1), dùng để chọn thẻ cho Ôn nhanh khi không có thẻ đến hạn */
  function recall(c, t){
    c = upgrade(c, t); if (!c || typeof c.s !== 'number') return c && c.d ? (c.d <= t ? .5 : .95) : 1;
    return R(Math.max(0, dnum(t) - dnum(c.lr || t)), c.s);
  }
  /* chữ nhỏ dưới nút chấm: thẻ sẽ quay lại sau bao lâu */
  function label(c, g, t){
    var n = next(c, g, t), k = dnum(n.d) - dnum(t);
    if (k <= 0) return 'ôn lại ngay';
    if (k < 30) return k + ' ngày';
    if (k < 365) return Math.round(k / 30) + ' tháng';
    return Math.round(k / 365 * 10) / 10 + ' năm';
  }
  window.FSRS = { next: next, recall: recall, label: label, W: W };
})();
