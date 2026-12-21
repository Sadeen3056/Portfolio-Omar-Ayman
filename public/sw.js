/* Offline support for the portfolio.
 * - The page itself: network first, falling back to the last cached copy.
 * - Scripts, styles, fonts, images and the CV: served from cache, refreshed in the background.
 * Bump CACHE_VERSION after big changes to drop old cached files. */
const CACHE_VERSION = "v1";
const CACHE = `portfolio-${CACHE_VERSION}`;

const STATIC = [
  "/", "/index.html", "/manifest.webmanifest", "/icon.svg", "/Omar_Ayman_Fathi_CV.pdf",
  "/images/omar-cutout.webp", "/images/omar-portrait-cut.webp", "/images/omar-portrait.jpg", "/images/omar-smile.jpg",
  "/images/projects/booking.jpg", "/images/projects/hse.jpg", "/images/projects/nexora.jpg",
  "/images/projects/recruitment.jpg", "/images/projects/woocommerce.jpg",
];

const put = async (cache, url, res) => { if (res && (res.ok || res.type === "opaque")) await cache.put(url, res.clone()); return res; };

// Reads the built index.html and caches every script, stylesheet and font it (transitively) needs.
async function precacheBuild(cache) {
  const html = await (await fetch("/index.html", { cache: "reload" })).text();
  await cache.put("/index.html", new Response(html, { headers: { "Content-Type": "text/html" } }));
  const assets = [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css|woff2?))"/g)].map((m) => new URL(m[1], self.location.origin).pathname);
  for (const url of assets) {
    try {
      const res = await fetch(url);
      await put(cache, url, res.clone());
      if (url.endsWith(".css")) {
        const css = await res.text();
        for (const m of css.matchAll(/url\(([^)]+)\)/g)) {
          const ref = m[1].replace(/["']/g, "");
          if (ref.startsWith("data:")) continue;
          const u = new URL(ref, new URL(url, self.location.origin));
          if (u.origin === self.location.origin) { try { await put(cache, u.pathname, await fetch(u.pathname)); } catch { /* ignore */ } }
        }
      }
    } catch { /* ignore a single failed asset */ }
  }
}

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(STATIC.map((u) => fetch(u).then((r) => put(cache, u, r)).catch(() => {})));
    await precacheBuild(cache).catch(() => {});
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("portfolio-") && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const fontHost = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (!sameOrigin && !fontHost) return; // GitHub, WhatsApp, etc. are not cached

  // page navigations: try the network, fall back to the cached shell
  if (req.mode === "navigate") {
    e.respondWith((async () => {
      try {
        const res = await fetch(req);
        const cache = await caches.open(CACHE);
        put(cache, "/index.html", res.clone());
        return res;
      } catch {
        return (await caches.match("/index.html")) || (await caches.match("/")) || Response.error();
      }
    })());
    return;
  }

  // everything else: cache first, refresh in the background
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    const refresh = fetch(req).then((res) => put(cache, req, res)).catch(() => null);
    if (hit) { e.waitUntil(refresh); return hit; }
    return (await refresh) || Response.error();
  })());
});
