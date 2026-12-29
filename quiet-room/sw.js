var V = "quiet-room-v1-47";
var VOICE = "qrvoice-1";   // recorded cues; kept across app updates. Change the number if a clip changes.
var FILES = ["./", "./index.html", "./manifest.webmanifest", "./privacy.html", "./terms.html", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./og-thumb.jpg", "./bg-home.webp", "./bg-night.webp", "./bg-moment.webp", "./bg-reset.webp", "./bg-done.webp", "./bg-sky.webp"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (x) { return x.indexOf("quiet-room-") === 0 && x !== V; }).map(function (x) { return caches.delete(x); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  e.respondWith(caches.match(e.request).then(function (r) { return r || fetch(e.request).then(function (n) { var u = e.request.url, voice = u.indexOf("/voice/") > -1; if (n && n.ok && e.request.method === "GET" && (voice || u.indexOf("/music-") > -1)) { var cp = n.clone(); caches.open(voice ? VOICE : V).then(function (c) { c.put(e.request, cp); }); } return n; }).catch(function () { return e.request.mode === "navigate" ? caches.match("./index.html") : Response.error(); }); }));
});
