/* ==========================================================================
   ORBIT LEX — Service Worker (Offline Support & Auto-Refresh App Shell)
   ========================================================================== */
const CACHE_NAME = "orbit-lex-20261230-111200";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./js/data/vocab.js",
  "./js/data/synonyms.js",
  "./js/data/sentences.js",
  "./js/data/part5.js",
  "./js/data/conversation.js",
  "./js/srs.js",
  "./js/audio.js",
  "./js/storage.js",
  "./js/app.js"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return Promise.all(
        ASSETS.map(function (url) {
          return cache.add(new Request(url, { cache: "reload" }));
        })
      );
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; })
            .map(function (k) { return caches.delete(k); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

/* Network-first (revalidating HTTP cache) for same-origin app assets so updates
   apply automatically when online, with instant cache fallback when offline. */
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  const networkReq = event.request.mode === "navigate"
    ? new Request(event.request.url, { cache: "no-cache" })
    : new Request(event.request, { cache: "no-cache" });

  event.respondWith(
    fetch(networkReq).then(function (response) {
      if (response && response.status === 200 && response.type === "basic") {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(event.request, copy);
        });
      }
      return response;
    }).catch(function () {
      return caches.match(event.request).then(function (cached) {
        return cached || caches.match("./index.html");
      });
    })
  );
});
