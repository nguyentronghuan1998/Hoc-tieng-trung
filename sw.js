/* Service worker: cho app cài lên màn hình chính và học được khi mất mạng.
   - Tệp của app (trang, bài học, thư viện nhỏ): ưu tiên tải mới; mạng chậm quá 3 giây
     hoặc mất mạng thì dùng bản đã lưu. Nhờ vậy đăng bản mới là người học thấy ngay,
     không cần đổi số phiên bản mỗi lần.
   - Tệp lớn (từ điển, bộ đọc chữ): lưu khi dùng lần đầu, lần sau mở ngay từ máy
     và cập nhật ngầm.
   - Phông chữ Google và nét chữ từ jsDelivr: lưu khi dùng lần đầu.
   Chỉ đổi CACHE khi sửa cách lưu trong tệp này. */
var CACHE = 'hoc-v1';
var CORE = [
  './', 'index.html', 'en.html', 'manifest.webmanifest',
  'lib/fun.js', 'lib/fun.css', 'lib/visit.js', 'lib/pwa.js', 'lib/backup.js', 'lib/feedback.js', 'lib/goal.js', 'lib/parallel.js', 'lib/tones.js', 'lib/entips.js', 'lib/fsrs.js', 'lib/kiemtra.js', 'lib/quests.js',
  'lib/hanzi-writer.min.js', 'lib/pinyin-pro.min.js',
  'data/lessons.json', 'data/readings.json', 'data/english.json', 'data/strokes.json',
  'icons/icon-192.png', 'icons/apple-touch-icon.png'
];
var BIG = /\/(data\/dict-vi\.txt|lib\/tesseract\/)/;

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(CORE.map(function (u) { return new Request(u, { cache: 'reload' }) }));
  }).then(function () { return self.skipWaiting() }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('hoc-') === 0 && k !== CACHE }).map(function (k) { return caches.delete(k) }));
  }).then(function () { return self.clients.claim() }));
});

function keep(req, res) {
  if (res && (res.ok || res.type === 'opaque')) {
    var copy = res.clone();
    caches.open(CACHE).then(function (c) { return c.put(req, copy) }).catch(function () {});
  }
  return res;
}
function fromCache(req) {
  return caches.match(req, { ignoreSearch: true }).then(function (r) {
    if (r) return r;
    if (req.mode === 'navigate') return caches.match('index.html');
    return Promise.reject(new Error('offline'));
  });
}
/* Ưu tiên mạng, có bản lưu thì chờ mạng tối đa 3 giây */
function networkFirst(e, req) {
  var net = fetch(req).then(function (res) { return keep(req, res) });
  e.waitUntil(net.catch(function () {}));
  return caches.match(req, { ignoreSearch: true }).then(function (cached) {
    if (!cached) return net.catch(function () { return fromCache(req) });
    return new Promise(function (ok) {
      var done = false;
      var t = setTimeout(function () { if (!done) { done = true; ok(cached) } }, 3000);
      net.then(function (r) { if (!done) { done = true; clearTimeout(t); ok(r) } },
               function () { if (!done) { done = true; clearTimeout(t); ok(cached) } });
    });
  });
}
/* Có bản lưu thì dùng ngay, đồng thời tải bản mới */
function staleWhileRevalidate(e, req) {
  return caches.match(req).then(function (cached) {
    var net = fetch(req).then(function (res) { return keep(req, res) });
    if (cached) { e.waitUntil(net.catch(function () {})); return cached }
    return net;
  });
}
function cacheFirst(req) {
  return caches.match(req).then(function (cached) {
    return cached || fetch(req).then(function (res) { return keep(req, res) });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  var url = new URL(req.url);
  if (url.origin === location.origin) {
    if (BIG.test(url.pathname)) e.respondWith(staleWhileRevalidate(e, req));
    else e.respondWith(networkFirst(e, req));
    return;
  }
  if (url.hostname === 'fonts.googleapis.com') { e.respondWith(staleWhileRevalidate(e, req)); return }
  if (url.hostname === 'fonts.gstatic.com' || (url.hostname === 'cdn.jsdelivr.net' && url.pathname.indexOf('/npm/hanzi-writer-data') === 0)) {
    e.respondWith(cacheFirst(req)); return;
  }
});
