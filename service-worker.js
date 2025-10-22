self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("qazion-cache").then((cache) => {
      return cache.addAll([
        "index.html",
        "login.html",
        "profile.html",
        "style.css",
        "script.js",
        "manifest.json"
      ]);
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
