/* Service worker: keeps the app working offline at sea, shows weather-alert notifications.
   All paths are relative to the worker's scope, so it works at "/" (server) and "/wpa-fish-id/" (GitHub Pages). */
const SHELL = "wpa-shell-v3";
const MEDIA = "wpa-media-v1";
const API = "wpa-api-v1";
const BASE = new URL("./", self.location).pathname;           // "/" or "/wpa-fish-id/"
const u = p => BASE + p;
const SHELL_FILES = ["", "index.html", "style.css", "app.css", "config.js", "strings.js", "app.js",
  "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png"].map(u);
const DATA_FILES = ["api/bootstrap", "api/alerts", "alerts.json", "data/species.json", "data/key.json", "data/contacts.json"].map(u);

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  const keep = [SHELL, MEDIA, API];
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => !keep.includes(k)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// network first (with a timeout, because signal at sea is weak), fall back to cache
async function networkFirst(req, cacheName, ms) {
  const cache = await caches.open(cacheName);
  try {
    const res = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch (e) {
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    throw e;
  }
}
async function cacheFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !url.pathname.startsWith(BASE)) return;
  const p = url.pathname;
  if (p.startsWith(u("admin")) || p.startsWith(u("api/admin"))) return;   // admin always live, never cached

  if (DATA_FILES.includes(p)) {
    e.respondWith(networkFirst(req, API, 8000));
  } else if (p.startsWith(u("img/")) || p.startsWith(u("media/"))) {
    e.respondWith(cacheFirst(req, MEDIA));
  } else if (req.mode === "navigate") {
    e.respondWith(networkFirst(new Request(u("index.html")), SHELL, 4000).catch(() => caches.match(u("index.html"))));
  } else if (SHELL_FILES.includes(p)) {
    e.respondWith(networkFirst(req, SHELL, 4000));
  }
});

self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: e.data && e.data.text() }; }
  e.waitUntil((async () => {
    await self.registration.showNotification(d.title || "Weather alert", {
      body: d.body || "",
      icon: u("icons/icon-192.png"),
      badge: u("icons/icon-192.png"),
      tag: "wpa-alert-" + (d.id || Date.now()),
      requireInteraction: d.level === "danger",
      vibrate: d.level === "danger" ? [400, 150, 400, 150, 400] : [200, 100, 200],
    });
    const cs = await self.clients.matchAll({ type: "window" });
    cs.forEach(c => c.postMessage({ type: "alert" }));
  })());
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = u("#weather");
  e.waitUntil((async () => {
    const cs = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of cs) { if ("focus" in c) { await c.navigate(url).catch(() => {}); return c.focus(); } }
    return self.clients.openWindow(url);
  })());
});
