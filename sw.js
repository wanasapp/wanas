var CACHE = 'wanas-v16';
var ASSETS = [
  './', 'index.html', 'main.css', 'main.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-180.png',
  'assets/2L3TNOC4.woff2', 'assets/6HBTCF3E.woff2', 'assets/7UAGB34N.woff2',
  'assets/DCUCO6EG.woff2', 'assets/E34RMFMI.woff2', 'assets/EDUFJISK.woff2',
  'assets/ESVYJHOG.woff2', 'assets/GWBPHQBQ.woff2', 'assets/KZYIEKM3.woff2',
  'assets/PQNVRRKH.otf', 'assets/RK4X2PXO.woff2', 'assets/WM77GZQE.ttf', 'assets/ZITNQAWX.woff2'
,
  './cards/share-01.png','./cards/share-02.png','./cards/share-03.png','./cards/share-04.png','./cards/share-05.png','./cards/share-06.png','./cards/share-07.png','./cards/share-08.png','./cards/share-09.png','./cards/share-10.png'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS.map(function (u) { return new Request(u, { cache: "reload" }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
    return hit || fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    });
  }));
});
