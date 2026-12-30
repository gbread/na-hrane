// Offline verze. V se přepisuje příkazem `node stamp.js` před nahráním.
const V = '896a5045ca';
const C = 'nahrane-' + V, FC = 'nahrane-pisma';
const FILES = ['./', 'style.css', 'plans.js', 'data.js', 'engine.js', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
const CSS = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600;700&display=swap';
async function fonts() { // písma jsou navíc, bez nich se použije písmo zařízení
  const c = await caches.open(FC); if (await c.match(CSS)) return;
  const r = await fetch(CSS); if (!r.ok) return; const t = await r.clone().text();
  const u = [...t.matchAll(/\/\* (latin|latin-ext) \*\/[^}]*?url\(([^)]+)\)/g)].map(m => m[2]);
  await c.addAll([...new Set(u)]); await c.put(CSS, r);
}
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => fonts().catch(() => {})).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('nahrane-') && x !== C && x !== FC).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET') return;
  if (u.origin === location.origin) e.respondWith(caches.open(C).then(async c => (await c.match(q.mode === 'navigate' ? './' : q, { ignoreSearch: true })) || fetch(q)));
  else if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(caches.open(FC).then(async c => (await c.match(q.url)) || fetch(q)));
});
