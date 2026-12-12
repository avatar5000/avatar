self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  // 앱 화면(html)은 항상 서버에 새 버전이 있는지 확인
  if (r.mode === 'navigate' || r.url.endsWith('.html') || r.url.endsWith('/')) {
    e.respondWith(fetch(r, { cache: 'no-cache' }).catch(() => caches.match(r)));
    return;
  }
  e.respondWith(fetch(r).catch(() => caches.match(r)));
});
