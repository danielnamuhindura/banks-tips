const CACHE = 'banks-tips-v6';

self.addEventListener('install', e => {
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.map(k => { if (k !== CACHE) return caches.delete(k); })
    )).then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  // 🛑 DON'T TOUCH ADMIN - Let ADMIN's own SW handle it!
  if (e.request.url.includes('/admin-app/')) {
    return;
  }
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});