const PAGES = { limit: 40, name: "mcce-pages-v2" };
// A build is about 150 files, so this holds the current one and part of the last.
const ASSETS = { limit: 220, name: "mcce-assets-v2" };
const IMAGES = { limit: 300, name: "mcce-images-v2" };
const CACHE_NAMES = [PAGES, ASSETS, IMAGES].map(({ name }) => name);

const ASSET_PATH_PREFIX = "/assets/";
// Images keep their address when they change, unlike build assets.
const IMAGE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !CACHE_NAMES.includes(key))
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Saving again moves an entry to the end, so the first keys are the oldest.
async function save(request, response, { limit, name }) {
  try {
    const cache = await caches.open(name);
    await cache.put(request, response);
    const keys = await cache.keys();
    const excess = keys.slice(0, Math.max(0, keys.length - limit));
    await Promise.all(excess.map((key) => cache.delete(key)));
  } catch {
    // Storage can be full or refused. The page already has its response.
  }
}

async function fetchAndSave(event, store) {
  const response = await fetch(event.request);
  // An error page kept here would go on being served after the fault is fixed.
  if (response.ok) {
    event.waitUntil(save(event.request, response.clone(), store));
  }
  return response;
}

async function findSaved(request, { name }) {
  const cache = await caches.open(name);
  return cache.match(request);
}

async function networkFirst(event, store) {
  try {
    return await fetchAndSave(event, store);
  } catch (error) {
    const saved = await findSaved(event.request, store);
    if (saved) {
      return saved;
    }
    throw new Error("offline and no cached page for this route", {
      cause: error,
    });
  }
}

function isFresh(response, maxAgeMs) {
  const savedAt = Date.parse(response.headers.get("date") ?? "");
  return Date.now() - savedAt < maxAgeMs;
}

async function cacheFirst(event, store, maxAgeMs) {
  const saved = await findSaved(event.request, store);
  if (saved && (maxAgeMs === undefined || isFresh(saved, maxAgeMs))) {
    return saved;
  }
  try {
    return await fetchAndSave(event, store);
  } catch (error) {
    if (saved) {
      return saved;
    }
    throw error;
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(event, PAGES));
  } else if (url.pathname.startsWith(ASSET_PATH_PREFIX)) {
    event.respondWith(cacheFirst(event, ASSETS));
  } else if (request.destination === "image") {
    event.respondWith(cacheFirst(event, IMAGES, IMAGE_MAX_AGE_MS));
  }
});
