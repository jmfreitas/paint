// A versão vem do index.html (sw.js?v=APP_VERSION): basta mudar APP_VERSION lá.
const VERSION = new URL(self.location).searchParams.get('v') || 'dev';
const CACHE = 'pintar-' + VERSION;
const FILES = ['./', 'index.html', 'manifest.json', 'icon.svg', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', (e) => {
  // cache: 'reload' ignora a cache HTTP do GitHub Pages (10 min) e vai buscar ao servidor
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FILES.map((f) =>
    fetch(new Request(f, { cache: 'reload' })).then((r) => { if (r.ok) return c.put(f, r); })))));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('pintar-') && k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

const isPage = (req) => {
  const u = new URL(req.url);
  return req.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('/index.html');
};

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (isPage(req)) {
    // Página: rede primeiro (traz sempre a versão mais recente); sem rede, usa a cópia guardada
    e.respondWith((async () => {
      try {
        const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 4000);
        const r = await fetch(req, { cache: 'no-cache', signal: ctrl.signal });
        clearTimeout(t);
        if (r.ok && req.mode === 'navigate') (await caches.open(CACHE)).put('./', r.clone());
        return r;
      } catch (err) {
        return (await caches.match('./')) || (await caches.match('index.html')) || Response.error();
      }
    })());
    return;
  }
  // Restantes ficheiros (ícones, manifest): cache primeiro
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req)));
});
