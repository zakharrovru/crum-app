const CACHE_VERSION='7013b47cb092';
const SHELL=["./Onest-OFL.txt","./app-192.png","./app-512.png","./app-COX3ZIIM.js","./assets/assorti.jpg","./assets/dubai.jpg","./assets/icon.svg","./assets/launchbento.webp","./assets/launchboxes.webp","./assets/launchcakes.webp","./assets/launchcookies.webp","./assets/launchcroissants.webp","./assets/launcheclairs.webp","./assets/launchextra.webp","./assets/launchjars.webp","./assets/launchlayers.webp","./assets/launchmix.webp","./assets/launchshells.webp","./assets/onest-cyrillic.woff2","./assets/onest-latin.woff2","./assets/six-jars.jpg","./assets/tiramisu.jpg","./assets/turbo.jpg","./assets/wordmark.jpg","./index.html","./manifest.webmanifest","./styles-CZ3NZ6KI.css"];
// CACHE_VERSION and SHELL are specific to this build, injected by scripts/build.mjs.
// Never claim other GitHub Pages projects or intercept unrelated requests on this origin.
const scope = new URL(self.registration.scope);
const namespace = scope.pathname === '/' ? 'sklad-shell-' : 'sklad:' + scope.pathname + ':';
const cacheName = namespace + CACHE_VERSION;
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(SHELL)));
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
      ),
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
      // Serve one consistent version of the shell. New builds activate after its tabs close.
      const cached = await cache.match(resource);
      return cached || fetch(request);
    }),
  );
});
