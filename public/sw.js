const V = 'taxcalc-__VERSION__';
const FILES = /*PRECACHE*/[];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(V).then((c) => Promise.allSettled(FILES.map((u) => c.add(new Request(u, { cache: 'reload' }))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(
      Promise.race([fetch(r), new Promise((_, j) => setTimeout(() => j(new Error('timeout')), 4000))])
        .then((res) => { if (res.ok) { const c = res.clone(); caches.open(V).then((x) => x.put('/', c)); } return res; })
        .catch(() => caches.match('/').then((h) => h || Response.error()))
    );
    return;
  }
  e.respondWith(caches.match(r).then((h) => h || fetch(r).then((res) => { if (res.ok) { const c = res.clone(); caches.open(V).then((x) => x.put(r, c)); } return res; })));
});
