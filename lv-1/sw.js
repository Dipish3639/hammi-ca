// Offline copy. Network first, so a new deploy shows up at once; the cache is only the fallback.
const CACHE = "lv1-v1";
const FILES = ["./", "app.js", "core.js", "content.js", "store.js", "style.css?v=1", "manifest.webmanifest", "icon.svg", "icon-192.png"];
const FONTS = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;

self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("lv1-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  const ours = url.origin === location.origin && url.pathname.startsWith(new URL("./", location).pathname);
  if (e.request.method !== "GET" || !(ours || FONTS.test(url.href))) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // The app page is the same whatever query it was opened with.
    const name = e.request.mode === "navigate" ? "./" : e.request;
    try {
      // Revalidate our own files, so an update never mixes old and new scripts from the browser cache.
      const fresh = await fetch(e.request, ours ? { cache: "no-cache" } : undefined);
      if (fresh.ok || fresh.type === "opaque") cache.put(name, fresh.clone());
      return fresh;
    } catch {
      return (await cache.match(name)) ?? Response.error();
    }
  })());
});
