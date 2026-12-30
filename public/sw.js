// Service worker: běh bez signálu. Při každé změně zvyš VERZE (a VER v index.html).
const VERZE = 'projekty-1.03';
const SOUBORY = ['./', './manifest.json', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'];
// Cizí zdroje, které se smí uložit (písmo, knihovny Firebase). Data a přihlášení nikdy.
const CIZI = ['fonts.googleapis.com', 'fonts.gstatic.com', 'www.gstatic.com'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERZE).then(c => c.addAll(SOUBORY)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(n => n !== VERZE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url), own = u.origin === self.location.origin;
  if (r.method !== 'GET' || (own && u.pathname.startsWith('/__/')) || (!own && !CIZI.includes(u.hostname))) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => {
      if (res.ok && u.pathname === '/') { const k = res.clone(); caches.open(VERZE).then(c => c.put('./', k)); }
      return res;
    }).catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
    if (res.ok || res.type === 'opaque') { const k = res.clone(); caches.open(VERZE).then(c => c.put(r, k)); }
    return res;
  })));
});
