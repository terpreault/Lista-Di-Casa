const CACHE = "casami-v9-ui-9.2.6";
const APP_SHELL = ["./", "./index.html", "./style.css?v=9.2.6", "./app.js?v=9.2.6", "./config.js", "./manifest.json", "./assets/casami-symbol.png", "./assets/casami-symbol-splash-transparent-v2.png", "./icons/favicon-32.png", "./icons/apple-touch-icon-180.png", "./icons/icon-192.png", "./icons/icon-512.png"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

const shellUrls = new Set(APP_SHELL.map(path => new URL(path, self.registration.scope).href));
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => (k === "casami-v9-ui" || k.startsWith("casami-v9-ui-")) && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

// Only public, versioned app resources use Cache Storage. Never intercept API,
// recovery links, signed photos, other project paths or authenticated requests.
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || !shellUrls.has(request.url) || request.headers.has("authorization")) return;
  event.respondWith((async () => {
    try { return await fetch(request); }
    catch (error) {
      const match = await (await caches.open(CACHE)).match(request);
      if (match) return match;
      throw error;
    }
  })());
});
