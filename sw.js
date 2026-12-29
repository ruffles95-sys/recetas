// Guarda la app en el teléfono para que abra sin conexión. VERSION la pone montar.py.
const CACHE = 'recetas-e10491fbd0', FICHEROS = ['./', 'manifest.webmanifest', 'icono-180.png', 'icono-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHEROS.map((f) => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('recetas-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/datos.json')) return;
  e.respondWith(caches.match(e.request.mode === 'navigate' ? './' : e.request, {ignoreSearch: true}).then((r) => r || fetch(e.request)));
});
