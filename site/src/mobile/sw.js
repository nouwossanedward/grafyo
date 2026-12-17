/*
 * Grafyo Mobile service worker (lot L5): the app opens without network.
 *
 * - Pages: network first, the last copy when offline.
 * - Built files (/assets/…, hashed names): cache first — a name never changes content.
 * - Grafyo Cloud (/api/…): never cached; the reports themselves live in the
 *   phone's storage, so they are readable offline anyway.
 * Scope: /src/mobile/ only, so the PowerPoint pane and Grafyo Web are untouched.
 */
const CACHE = "grafyo-mobile-v1";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("grafyo-mobile-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin || url.pathname.includes("/api/")) return;
  if (req.mode === "navigate" || url.pathname.endsWith(".webmanifest")) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match(new URL("./mobile.html", self.location.href)))),
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        }),
    ),
  );
});
