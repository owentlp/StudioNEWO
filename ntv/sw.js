// NTV, kept on the device: the page, its lists, icons and the loading mark, so a second visit opens at once. Never the video,
// never archive.org. export_site.py writes a new VERSION at every export: the next visit then fetches everything anew.
const VERSION = '2026-12-16 004141', NAME = 'ntv ' + VERSION;
const FIRST = ['./', 'data/index.json', 'ntv.webmanifest', 'icons/ntv-192.png'];  // the loading mark (../js/loader3d-*) is kept when the NFB cover first needs it
const HERE = new URL('./', self.location).href;

// Each file past the browser's own cache, so a new version never keeps an old page. One that fails does not stop the rest
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(async c => {
  await Promise.all(FIRST.slice(0, 2).map(u => c.add(new Request(u, { cache: 'reload' }))));
  await Promise.all(FIRST.slice(2).map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
  await self.skipWaiting();
})));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('ntv ') && n !== NAME) await caches.delete(n);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || r.headers.has('range')) return;
  const page = r.mode === 'navigate' && (u.href.split(/[?#]/)[0] === HERE || u.pathname.endsWith('/ntv/index.html'));
  if (!page && !u.href.startsWith(HERE) && !/\/js\/loader3d-[\w.-]+$/.test(u.pathname)) return;
  if (u.pathname.endsWith('/sw.js')) return;
  e.respondWith((async () => {
    const c = await caches.open(NAME), key = page ? HERE : u.href, hit = await c.match(key, { ignoreSearch: !/\/data\/(c|find)/.test(u.pathname) });
    if (hit) return hit;
    const a = await fetch(r); if (a.ok && a.type === 'basic') c.put(key, a.clone()).catch(() => {});
    return a;
  })());
});
