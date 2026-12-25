// Lets the app open with no connection and no server running.
const CACHE = 'mindread-v1';
const PAGE = './';
const EXTRAS = ['./manifest.webmanifest', './favicon.svg', './icon-180.png', './icon-192.png', './icon-512.png'];

const assetUrls = (html) => [...html.matchAll(/(?:src|href)="([^"]*assets\/[^"]+)"/g)].map((m) => new URL(m[1], self.registration.scope).href);

// Stores the page together with the files it needs, then drops files from older builds.
const storePage = async (response) => {
  const cache = await caches.open(CACHE);
  const assets = assetUrls(await response.clone().text());
  if (!assets.length) return; // a dev server or an error page, not a build
  const missing = [];
  for (const url of assets) if (!(await cache.match(url, { ignoreVary: true }))) missing.push(url);
  await cache.addAll(missing);
  await cache.put(PAGE, response);
  for (const request of await cache.keys()) {
    if (request.url.includes('/assets/') && !assets.includes(request.url)) await cache.delete(request);
  }
};

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    await storePage(await fetch(PAGE, { cache: 'reload' }));
    await (await caches.open(CACHE)).addAll(EXTRAS);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

const openPage = async (event) => {
  const cached = await caches.match(PAGE, { ignoreVary: true });
  const network = fetch(event.request).then((response) => {
    if (response.ok) event.waitUntil(storePage(response.clone()).catch(() => {}));
    return response;
  });
  if (!cached) return network;
  // Prefer the newest version, but do not wait long on a poor connection.
  const slow = new Promise((resolve) => { setTimeout(resolve, 3000, cached); });
  return Promise.race([network.then((r) => (r.ok ? r : cached)).catch(() => cached), slow]);
};

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') {
    event.respondWith(openPage(event));
    return;
  }
  const path = request.url.slice(self.registration.scope.length);
  if (path.startsWith('assets/') || EXTRAS.includes(`./${path}`)) {
    event.respondWith(caches.match(request, { ignoreVary: true }).then((hit) => hit || fetch(request)));
  }
});
