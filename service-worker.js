/* NUMEN offline app shell. Bump CACHE_VERSION whenever you publish an update. */
const CACHE_VERSION = 'numen-v4-2-pwa-8';
const APP_SHELL = ['./', './index.html', './manifest.webmanifest', './numen-192.png', './numen-512.png', './numen-512-maskable.png'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE_VERSION).then(cache => cache.addAll(APP_SHELL))); self.skipWaiting(); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_VERSION).map(key => caches.delete(key))))); self.clients.claim(); });
self.addEventListener('fetch', event => {
  const request = event.request; if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const sdk = url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/');
  if (url.origin !== self.location.origin && !sdk) return;
  if (request.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/')) {
    event.respondWith(fetch(request).then(response => { if (response && response.ok) { const copy = response.clone(); caches.open(CACHE_VERSION).then(cache => cache.put('./index.html', copy)); } return response; }).catch(() => caches.match('./index.html').then(cached => cached || caches.match('./')))); return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => { if (response && (response.ok || (sdk && response.type === 'opaque'))) { const copy = response.clone(); caches.open(CACHE_VERSION).then(cache => cache.put(request, copy)); } return response; })));
});
