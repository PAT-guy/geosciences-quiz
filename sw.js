importScripts("./assets.js");

const prefix = "geosciences-quiz-" + self.registration.scope + "-";
const cacheName = prefix + version;
const paths = new Set(
  assets.map((path) => new URL(path, self.registration.scope).href),
);

self.addEventListener("install", (event) => {
  // Sans cela, la nouvelle version attend la fermeture de tous les onglets.
  self.skipWaiting();
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) =>
        // no-cache : revalider auprès du serveur sans retélécharger l'inchangé.
        cache.addAll(
          [...paths].map((url) => new Request(url, { cache: "no-cache" })),
        ),
      ),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith(prefix) && key !== cacheName)
          await caches.delete(key);
      }
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  url.search = "";
  if (url.href === self.registration.scope) url.pathname += "index.html";
  if (!paths.has(url.href)) return;
  event.respondWith(
    caches
      .open(cacheName)
      .then(
        async (cache) => (await cache.match(url.href)) || fetch(event.request),
      ),
  );
});
