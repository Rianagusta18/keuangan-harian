  const CACHE_NAME = "keuangan-harian-v1";
  const FILES_TO_CACHE = [
      "index.html",
      "style.css",
      "script.js",
      "manifest.json"
  ];

  // Install service worker
  self.addEventListener("install", function (event) {
      event.waitUntil(
          caches.open(CACHE_NAME).then(function (cache) {
              return cache.addAll(FILES_TO_CACHE);
          })
      );
  });

  // Fetch cache
  self.addEventListener("fetch", function (event) {
      event.respondWith(
          caches.match(event.request).then(function (response) {
              return response || fetch(event.request);
          })
      );
  });
