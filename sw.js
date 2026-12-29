// Netwerk eerste (altyd die nuutste weergawe), kas as daar geen sein is nie.
const C = 'mulders-v3';
const F = ['./', 'index.html', 'manifest.json', 'icons/icon-192-v2.png', 'icons/icon-512-v2.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  // Vee net hierdie app se eie ou kas uit; ander apps op dieselfde webadres deel die stoorplek.
  e.waitUntil(caches.keys().then(k => Promise.all(
    k.filter(x => x.startsWith('mulders-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET') return;
  const own = new URL(q.url).origin === location.origin;
  const net = own ? fetch(q.url, { cache: 'no-cache' }) : fetch(q);
  e.respondWith(net.then(r => {
    if (r.ok || r.type === 'opaque') {
      const c = r.clone();
      e.waitUntil(caches.open(C).then(x => x.put(q, c)));
    }
    return r;
  }).catch(() => caches.open(C).then(x => x.match(q, { ignoreSearch: own })).then(m => m || Response.error())));
});
