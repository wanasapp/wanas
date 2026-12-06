var CACHE = 'wanas-v17';
var ASSETS = [
  './', 'index.html', 'main.css', 'main.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-180.png',
  'assets/2L3TNOC4.woff2', 'assets/6HBTCF3E.woff2', 'assets/7UAGB34N.woff2',
  'assets/DCUCO6EG.woff2', 'assets/E34RMFMI.woff2', 'assets/EDUFJISK.woff2',
  'assets/ESVYJHOG.woff2', 'assets/GWBPHQBQ.woff2', 'assets/KZYIEKM3.woff2',
  'assets/PQNVRRKH.otf', 'assets/RK4X2PXO.woff2', 'assets/WM77GZQE.ttf', 'assets/ZITNQAWX.woff2',
  './cards/share-01.png','./cards/share-02.png','./cards/share-03.png','./cards/share-04.png','./cards/share-05.png','./cards/share-06.png','./cards/share-07.png','./cards/share-08.png','./cards/share-09.png','./cards/share-10.png'
];
self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      // Cache each asset independently: one failing file must not kill the whole install.
      return Promise.all(ASSETS.map(function (u) {
        return c.add(new Request(u, { cache: 'reload' })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
    .then(function () {
      // Self-heal: reload every open app window so a stuck old page (with no
      // auto-reload listener of its own) gets the fresh version immediately.
      return self.clients.matchAll({ type: 'window' }).then(function (cs) {
        return Promise.all(cs.map(function (c) {
          return c.navigate(c.url.split('#')[0]).catch(function () {});
        }));
      });
    })
  );
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') {
    // App shell: serve the cached page; if it is somehow missing, try the
    // network, and if that fails (offline) fall back to the cached root.
    e.respondWith(
      caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        return fetch(e.request).then(function (res) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
          return res;
        }).catch(function () {
          return caches.match('./').then(function (root) {
            return root || Response.error();
          });
        });
      })
    );
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
    return hit || fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    });
  }));
});
