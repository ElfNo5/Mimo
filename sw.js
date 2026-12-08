/* Mimo 1.11.1: offline */
const C = "mimo-1.11.1", SHELL = ["./", "index.html", "pwa.js", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "assets/atkinson-next.woff2", "assets/grenze-gotisch-600.woff2", "assets/gym_dark.webp", "assets/gym_light.webp", "assets/im-fell-english-italic.woff2", "assets/im-fell-english-sc.woff2", "assets/im-fell-english.woff2", "assets/nunito-italic.woff2", "assets/nunito.woff2", "assets/rubber_dark.png", "assets/rubber_light.png", "assets/unifraktur-maguntia.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("mimo-") && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, { ignoreSearch: r.mode === "navigate" }).then(hit => hit || fetch(r).then(res => {
    if (res.ok && res.type === "basic") { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => r.mode === "navigate" ? caches.match("index.html") : Response.error())));
});
