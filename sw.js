const CACHE_VERSION = "csd-magic-v20261214-1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets_config.js",
  "./all_lessons.json",
  "./stage1_trees_v3.html",
  "./stage1_tetris_v4.html",
  "./stage1_wordsearch_v2.html",
  "./stage2_mole_v5.html",
  "./stage2_runner_v3.html",
  "./stage_bubble_v4.html",
  "./stage3_memory.html",
  "./stage3_bridge_v4.html",
  "./stage_slash_v2.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith("csd-magic-") && k !== CACHE_VERSION)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

async function notifyClients(message) {
  const clientList = await self.clients.matchAll({ includeUncontrolled: true });
  for (const client of clientList) {
    client.postMessage(message);
  }
}

async function precacheUrls(urls) {
  const cache = await caches.open(CACHE_VERSION);
  const uniqueUrls = Array.from(
    new Set(
      [...CORE_ASSETS, ...(Array.isArray(urls) ? urls : [])]
        .filter((u) => typeof u === "string" && u.trim().length > 0)
    )
  );

  let done = 0;
  const total = uniqueUrls.length;
  await notifyClients({ type: "PRECACHE_PROGRESS", done, total });

  for (const url of uniqueUrls) {
    try {
      const response = await fetch(url, { cache: "no-cache" });
      if (response && response.ok) {
        await cache.put(url, response.clone());
      }
    } catch (e) {
      // 單一不存在或暫時失敗的素材略過，不中斷整體預載
    } finally {
      done += 1;
      if (done % 5 === 0 || done === total) {
        await notifyClients({ type: "PRECACHE_PROGRESS", done, total });
      }
    }
  }

  await notifyClients({ type: "PRECACHE_COMPLETE", total });
}

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || typeof data !== "object") return;
  if (data.type === "PRECACHE_ALL") {
    event.waitUntil(precacheUrls(data.urls || []));
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((networkRes) => {
        if (networkRes && networkRes.ok) {
          const copy = networkRes.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return networkRes;
      })
      .catch(() => caches.match(req))
  );
});