// Coach des fêtes : fonctionnement hors connexion. Changer VERSION à chaque mise à jour.
const PREFIXE = 'coach-des-fetes-';
const VERSION = PREFIXE + '3b2aab482b';
const FICHIERS = [
 "./",
 "index.html",
 "manifest.webmanifest",
 "icones/icone-192.png",
 "icones/icone-512.png",
 "polices/figtree-latin-400-normal.woff2",
 "polices/figtree-latin-600-normal.woff2",
 "polices/figtree-latin-700-normal.woff2",
 "polices/gabarito-latin-600-normal.woff2",
 "polices/gabarito-latin-700-normal.woff2",
 "polices/gabarito-latin-800-normal.woff2",
 "polices/bricolage-grotesque-latin-700-normal.woff2",
 "polices/bricolage-grotesque-latin-800-normal.woff2",
 "polices/fraunces-latin-600-normal.woff2",
 "polices/fraunces-latin-700-normal.woff2",
 "polices/young-serif-latin-400-normal.woff2"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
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
  if (q.mode === 'navigate') {
    // La page : réseau d'abord pour recevoir les mises à jour, copie locale sinon.
    e.respondWith(fetch(q).then(r => {
      if (r.ok) { const copie = r.clone(); e.waitUntil(caches.open(VERSION).then(c => c.put('index.html', copie))); }
      return r;
    }).catch(() => caches.open(VERSION).then(c => c.match('index.html'))));
    return;
  }
  e.respondWith(caches.open(VERSION).then(c => c.match(q).then(r => r || fetch(q))));
});
