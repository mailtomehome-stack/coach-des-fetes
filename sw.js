// Coach des fêtes : fonctionnement hors connexion. Changer VERSION à chaque mise à jour.
const PREFIXE = 'coach-des-fetes-';
const VERSION = PREFIXE + '0287d69098';
const FICHIERS = [
 "./",
 "index.html",
 "jsqr.js",
 "manifest.webmanifest",
 "icones/icone-192.png",
 "icones/icone-512.png",
 "polices/hanken-grotesk-latin-400-normal.woff2",
 "polices/hanken-grotesk-latin-500-normal.woff2",
 "polices/hanken-grotesk-latin-600-normal.woff2",
 "polices/hanken-grotesk-latin-700-normal.woff2",
 "polices/bodoni-moda-latin-500-normal.woff2"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

// D'autres applications partagent la même adresse : on n'efface que nos propres copies.
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(l => Promise.all(l.filter(k => k.startsWith(PREFIXE) && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  if (new URL(q.url).pathname.endsWith('/version.json')) return;
  if (q.mode === 'navigate') {
    // La page : réseau d'abord, sans la copie du navigateur, pour recevoir les mises à jour ; copie locale sinon.
    e.respondWith(fetch(q.url, { cache: 'no-store' }).then(r => {
      if (r.ok) { const copie = r.clone(); e.waitUntil(caches.open(VERSION).then(c => c.put('index.html', copie))); }
      return r;
    }).catch(() => caches.open(VERSION).then(c => c.match('index.html'))));
    return;
  }
  e.respondWith(caches.open(VERSION).then(c => c.match(q).then(r => r || fetch(q))));
});
