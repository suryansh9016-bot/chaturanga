/* Chaturanga service worker: cache the site's own files so the installed
   app opens fast and works offline. Only same-origin files listed below are
   cached; Lichess requests always go to the network, and the Stockfish
   engine is one of the cached same-origin files (local-only, no CDN). */
var CACHE = 'chaturanga-v28-63b';
var FILES = [
  "index.html",
  "manifest.json",
  "assets/manifest-green.json",
  "assets/manifest-blue.json",
  "assets/manifest-brown.json",
  "assets/manifest-grey.json",
  "assets/manifest-dark.json",
  "assets/manifest-white.json",
  "assets/manifest-ultra.json",
  "assets/manifest-lavender.json",
  "assets/manifest-cherry.json",
  "assets/manifest-vines.json",
  "assets/manifest-techno.json",
  "assets/manifest-technoultra.json",
  "assets/manifest-marine.json",
  "assets/manifest-space.json",
  "assets/manifest-space2.json",
  "assets/manifest-jungle.json",
  "assets/manifest-miami.json",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "apple-touch-icon.png",
  "favicon.png",
  "assets/pieces/bB.svg",
  "assets/pieces/bK.svg",
  "assets/pieces/bN.svg",
  "assets/pieces/bP.svg",
  "assets/pieces/bQ.svg",
  "assets/pieces/bR.svg",
  "assets/pieces/wB.svg",
  "assets/pieces/wK.svg",
  "assets/pieces/wN.svg",
  "assets/pieces/wP.svg",
  "assets/pieces/wQ.svg",
  "assets/pieces/wR.svg",
  "assets/pieces-modern/bB.svg",
  "assets/pieces-modern/bK.svg",
  "assets/pieces-modern/bN.svg",
  "assets/pieces-modern/bP.svg",
  "assets/pieces-modern/bQ.svg",
  "assets/pieces-modern/bR.svg",
  "assets/pieces-modern/wB.svg",
  "assets/pieces-modern/wK.svg",
  "assets/pieces-modern/wN.svg",
  "assets/pieces-modern/wP.svg",
  "assets/pieces-modern/wQ.svg",
  "assets/pieces-modern/wR.svg",
  "assets/pieces-simple/bB.svg",
  "assets/pieces-simple/bK.svg",
  "assets/pieces-simple/bN.svg",
  "assets/pieces-simple/bP.svg",
  "assets/pieces-simple/bQ.svg",
  "assets/pieces-simple/bR.svg",
  "assets/pieces-simple/wB.svg",
  "assets/pieces-simple/wK.svg",
  "assets/pieces-simple/wN.svg",
  "assets/pieces-simple/wP.svg",
  "assets/pieces-simple/wQ.svg",
  "assets/pieces-simple/wR.svg",
  "assets/pieces-pixel/bB.png",
  "assets/pieces-pixel/bK.png",
  "assets/pieces-pixel/bN.png",
  "assets/pieces-pixel/bP.png",
  "assets/pieces-pixel/bQ.png",
  "assets/pieces-pixel/bR.png",
  "assets/pieces-pixel/wB.png",
  "assets/pieces-pixel/wK.png",
  "assets/pieces-pixel/wN.png",
  "assets/pieces-pixel/wP.png",
  "assets/pieces-pixel/wQ.png",
  "assets/pieces-pixel/wR.png",
  "assets/pieces-jungle/bB.svg",
  "assets/pieces-jungle/bK.svg",
  "assets/pieces-jungle/bN.svg",
  "assets/pieces-jungle/bP.svg",
  "assets/pieces-jungle/bQ.svg",
  "assets/pieces-jungle/bR.svg",
  "assets/pieces-jungle/wB.svg",
  "assets/pieces-jungle/wK.svg",
  "assets/pieces-jungle/wN.svg",
  "assets/pieces-jungle/wP.svg",
  "assets/pieces-jungle/wQ.svg",
  "assets/pieces-jungle/wR.svg",
  "assets/pieces-space/bB.svg",
  "assets/pieces-space/bK.svg",
  "assets/pieces-space/bN.svg",
  "assets/pieces-space/bP.svg",
  "assets/pieces-space/bQ.svg",
  "assets/pieces-space/bR.svg",
  "assets/pieces-space/wB.svg",
  "assets/pieces-space/wK.svg",
  "assets/pieces-space/wN.svg",
  "assets/pieces-space/wP.svg",
  "assets/pieces-space/wQ.svg",
  "assets/pieces-space/wR.svg",
  "assets/pieces-twelve/bB.svg",
  "assets/pieces-twelve/bK.svg",
  "assets/pieces-twelve/bN.svg",
  "assets/pieces-twelve/bP.svg",
  "assets/pieces-twelve/bQ.svg",
  "assets/pieces-twelve/bR.svg",
  "assets/pieces-twelve/wB.svg",
  "assets/pieces-twelve/wK.svg",
  "assets/pieces-twelve/wN.svg",
  "assets/pieces-twelve/wP.svg",
  "assets/pieces-twelve/wQ.svg",
  "assets/pieces-twelve/wR.svg",
  "assets/ice-board.webp",
  "assets/marble-board.webp",
  "assets/misty-war-board.webp",
  "assets/background-winter.webp",
  "assets/background-winter-castle-gate.webp",
  "assets/background-winter-king-night.webp",
  "assets/background-winter-king-day.webp",
  "assets/pieces-winter/bB.webp",
  "assets/pieces-winter/bK.webp",
  "assets/pieces-winter/bN.webp",
  "assets/pieces-winter/bP.webp",
  "assets/pieces-winter/bQ.webp",
  "assets/pieces-winter/bR.webp",
  "assets/pieces-winter/wB.webp",
  "assets/pieces-winter/wK.webp",
  "assets/pieces-winter/wN.webp",
  "assets/pieces-winter/wP.webp",
  "assets/pieces-winter/wQ.webp",
  "assets/pieces-winter/wR.webp",
  "assets/snow-cap-blob.webp",
  "assets/snow-cap-zip-daily-left.webp",
  "assets/snow-cap-zip2-rapid.webp",
  "assets/snow-cap-zip2-blitz.webp",
  "assets/snow-cap-zip2-gr-left.webp",
  "assets/snow-cap-zip2-gr-right.webp",
  "assets/snow-cap-zip2-right.webp",
  "assets/sounds/chesscom-move.mp3",
  "assets/sounds/chesscom-capture.mp3",
  "assets/sounds/chesscom-check.mp3",
  "assets/sounds/chesscom-castle.mp3",
  "assets/sounds/chesscom-wrong.mp3",
  "assets/sounds/chesscom-start.mp3",
  "assets/sounds/chesscom-end.mp3",
  "assets/sounds/chesscom-success.mp3",
  "assets/sounds/chesscom-promote.mp3",
  "assets/sounds/chesscom-select.mp3",
  "assets/sounds/lichess-move.mp3",
  "assets/sounds/lichess-capture.mp3",
  "assets/sounds/lichess-notify.mp3",
  "assets/sounds/lichess-error.mp3",
  "assets/sounds/lichess-select.mp3",
  "assets/sounds/lichess-confirm.mp3",
  "assets/sounds/grass-stepA.ogg",
  "assets/sounds/grass-stepB.ogg",
  "assets/sounds/grass-digA.ogg",
  "assets/sounds/grass-digB.ogg",
  "assets/sounds/grass-digC.ogg",
  "assets/sounds/grass-rustleA.ogg",
  "assets/sounds/grass-rustleB.ogg",
  "assets/sounds/grass-rustleC.ogg",
  "assets/sounds/grass-rustleD.ogg",
  "assets/sounds/nature-move.mp3",
  "assets/sounds/nature-capture.mp3",
  "assets/sounds/nature-check.mp3",
  "assets/sounds/nature-castle.mp3",
  "assets/sounds/nature-wrong.mp3",
  "assets/sounds/nature-select.mp3",
  "assets/sounds/nature-start.mp3",
  "assets/sounds/nature-end.mp3",
  "assets/sounds/nature-success.mp3",
  "assets/sounds/nature-promote.mp3",
  /* v28.39: Green Wind's official track — streams progressively on
     first open (page no longer carries the 2.8 MB blob), precached
     here so repeat opens play instantly from cache. Install runs in
     the background and a single failed entry is skipped, so this
     never blocks the page load. */
  "audio/leaves-of-chaturanga.mp3",
  /* v28.60 bk13: Winter's official track — "Winter of Chaturanga",
     streams progressively like Green Wind's Leaves; precached here
     so repeat opens play instantly from cache. */
  "audio/winter-of-chaturanga.mp3",
  /* v28.59: the vendored Stockfish engine + the update manifest, so the
     app works offline after one install. A missing file is skipped
     (install never fails on one bad entry, as before). */
  "assets/stockfish/stockfish-17.1-lite-single-03e3232.js",
  "assets/stockfish/stockfish-17.1-lite-single-03e3232.wasm",
  "assets/stockfish/stockfish-10.js",
  "version.json",
  "firebase-messaging-sw.js"
];
self.addEventListener('install', function (e) {
  /* v28.4: add files one by one — a single missing file used to fail
     the whole atomic addAll() and the worker never installed. A bad
     entry is now skipped and logged instead. */
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(FILES.map(function (f) {
      return c.add(f).catch(function (err) {
        try { console.warn('[sw] skip precache', f, err); } catch (e2) {}
      });
    }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  /* v28.59 patch 1: the vendored engine files (stockfish-17.1 js/wasm,
     stockfish-10 js) are precached same-origin and local-only — no CDN
     is involved anywhere. This network-first rule covers any stockfish
     request with cache fallback; everything else is cache-first. */
  if (e.request.url.indexOf('stockfish') !== -1) {
    e.respondWith(fetch(e.request).then(function (res) {
      try {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      } catch (err) {}
      return res;
    }).catch(function () { return caches.match(e.request); }));
    return;
  }
  e.respondWith(caches.match(e.request).then(function (hit) {
    if (hit) return hit;
    return fetch(e.request);
  }).catch(function () {
    /* v28.59: offline + uncached navigation falls back to the cached
       app shell instead of a browser error page. */
    if (e.request.mode === 'navigate') return caches.match('index.html');
    return fetch(e.request);
  }));
});
