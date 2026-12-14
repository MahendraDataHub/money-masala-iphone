/* Money Masala offline cache — change VERSION to push an update */
var VERSION = "pm-1";
var FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "lib/jspdf.umd.min.js",
  "fonts/baloo-2-devanagari-400-normal.woff2",
  "fonts/baloo-2-devanagari-600-normal.woff2",
  "fonts/baloo-2-devanagari-700-normal.woff2",
  "fonts/baloo-2-latin-400-normal.woff2",
  "fonts/baloo-2-latin-600-normal.woff2",
  "fonts/baloo-2-latin-700-normal.woff2",
  "fonts/deva-400.woff2",
  "fonts/deva-600.woff2",
  "fonts/deva-700.woff2",
  "fonts/mukta-devanagari-400-normal.woff2",
  "fonts/mukta-devanagari-600-normal.woff2",
  "fonts/mukta-devanagari-700-normal.woff2",
  "fonts/mukta-latin-400-normal.woff2",
  "fonts/mukta-latin-600-normal.woff2",
  "fonts/mukta-latin-700-normal.woff2",
  "fonts/nunito-latin-400-normal.woff2",
  "fonts/nunito-latin-600-normal.woff2",
  "fonts/nunito-latin-700-normal.woff2",
  "fonts/nunito-latin-800-normal.woff2",
  "fonts/poppins-latin-400-normal.woff2",
  "fonts/poppins-latin-600-normal.woff2",
  "fonts/poppins-latin-700-normal.woff2",
  "fonts/quicksand-latin-400-normal.woff2",
  "fonts/quicksand-latin-600-normal.woff2",
  "fonts/quicksand-latin-700-normal.woff2",
  "fonts/varela-round-latin-400-normal.woff2"
];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || fetch(e.request).then(function (res) { var cp = res.clone(); caches.open(VERSION).then(function (c) { c.put(e.request, cp); }); return res; }); }).catch(function () { return caches.match("./index.html"); }));
});
