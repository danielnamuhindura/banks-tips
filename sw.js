self.addEventListener('install', e => {
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', e => {
  // 🛑 DON'T TOUCH ADMIN - Let ADMIN's own SW handle it!
  if (e.request.url.includes('/admin-app/')) {
    return;
  }
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});