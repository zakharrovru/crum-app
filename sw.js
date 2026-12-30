const CACHE_VERSION='c6ce8d83f981';
const SHELL=["./app-192.png","./app-512.png","./assets/icon.svg","./index.html","./manifest.webmanifest","./photos/closed.webp","./photos/crate.webp","./photos/gifts.webp","./photos/jars.webp","./photos/launchbento.webp","./photos/launchboxes.webp","./photos/launchcakes.webp","./photos/launchcookies.webp","./photos/launchcroissants.webp","./photos/launcheclairs.webp","./photos/launchextra.webp","./photos/launchlayers.webp","./photos/launchmix.webp","./photos/launchshells.webp","./photos/layers1.webp","./photos/layers2.webp","./photos/layers3.webp","./photos/party.webp","./photos/short.webp","./photos/special.webp"];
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
