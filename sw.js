// Cache-first app shell so the test works with no signal.
// Bump CACHE when the question set or UI changes.
const CACHE = "apes-final-v11";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./img/atmo-altitude.png",
  "./img/atmo-layers.png",
  "./img/atmo-profile.png",
  "./img/circulation.png",
  "./img/ipm-graph.png",
  "./img/latitudes.png",
  "./img/percolation.png",
  "./img/plates.png",
  "./img/rain-shadow.png",
  "./img/solstice-tilt.png",
  "./img/worldmap.png",
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(e.request)
        .then(res => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(e.request, copy));
          }
          return res;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
