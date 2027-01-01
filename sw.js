const CACHE_VERSION='e01a1593487d';
const BUNDLED=true;
const SHELL=["./Onest-OFL.txt","./app-192.png","./app-512.png","./app-VZHSOEQF.js","./assets/cherry-pepper.jpg","./assets/dream-cloud.webp","./assets/dream-jar.webp","./assets/dream-treats.webp","./assets/dubai.jpg","./assets/giftwrap.webp","./assets/icon.svg","./assets/ingredients.jpg","./assets/launchlayers.webp","./assets/layers2.webp","./assets/layers3.webp","./assets/mixbox.webp","./assets/onest-cyrillic.woff2","./assets/onest-latin.woff2","./assets/six-jars.jpg","./assets/skater.webp","./assets/tiramisu.jpg","./assets/turbo.jpg","./assets/unbounded-OFL.txt","./assets/unbounded-cyrillic.woff2","./assets/unbounded-latin.woff2","./assets/white-launchbento.webp","./assets/white-launchboxes.webp","./assets/white-launchcakes.webp","./assets/white-launchcookies.webp","./assets/white-launchcroissants.webp","./assets/white-launcheclairs.webp","./assets/white-launchextra.webp","./assets/white-launchjars.webp","./assets/white-launchmix.webp","./assets/white-launchshells.webp","./assets/white-party.webp","./assets/white-special.webp","./assets/wordmark.jpg","./index.html","./manifest.webmanifest","./styles-RINI26X7.css"];
// CACHE_VERSION, BUNDLED and SHELL are specific to this build, injected by scripts/build.mjs.
// Never claim other GitHub Pages projects or intercept unrelated requests on this origin.
const scope = new URL(self.registration.scope);
const namespace = scope.pathname === '/' ? 'sklad-shell-' : 'sklad:' + scope.pathname + ':';
const cacheName = namespace + CACHE_VERSION;
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName);
      // Refresh stable asset names, even if an earlier HTTP cache entry is still fresh.
      await cache.addAll(SHELL.map((file) => new Request(file, { cache: 'reload' })));
      // Our Pages modules are content-addressed. Open tabs can finish on the previous build.
      if (BUNDLED) await self.skipWaiting();
    })(),
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(namespace) && key !== cacheName)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => (BUNDLED ? self.clients.claim() : undefined)),
  );
});
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const relative = url.pathname.slice(scope.pathname.length);
  const entry = request.mode === 'navigate' && (relative === '' || relative === 'index.html');
  const resource = entry ? './index.html' : './' + relative;
  if (!SHELL.includes(resource)) return;
  event.respondWith(
    caches.open(cacheName).then(async (cache) => {
      // Server builds use unbundled modules and activate only after their tabs close.
      const cached = await cache.match(resource);
      return cached || fetch(request);
    }),
  );
});
