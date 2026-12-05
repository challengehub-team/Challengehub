/* ChallengeHub web app service worker (iOS PWA + installable web app). */

const CACHE_NAME = "challengehub-app-v7";

const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png",
  "./favicon.svg",
  "./sql-wasm.wasm",
  "./avatars/male-1.svg",
  "./avatars/male-2.svg",
  "./avatars/male-3.svg",
  "./avatars/male-4.svg",
  "./avatars/male-5.svg",
  "./avatars/male-6.svg",
  "./avatars/female-1.svg",
  "./avatars/female-2.svg",
  "./avatars/female-3.svg",
  "./avatars/female-4.svg",
  "./avatars/female-5.svg",
  "./avatars/female-6.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

// The page can ask a waiting worker to take over immediately (used by the
// cross-platform "Refresh now" update notice).
self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  // Never cache API traffic. Authentication and payment responses must
  // always come from the network.
  if (url.pathname.startsWith("/api/")) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() =>
        caches
          .match("./index.html")
          .then((cached) => cached || caches.match("./"))
      )
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;

      return fetch(request).then((response) => {
        if (!response || response.status !== 200) return response;

        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        return response;
      });
    })
  );
});
