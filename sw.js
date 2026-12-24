// Service worker — le jeu fonctionne hors ligne après la première visite.
// Navigation (HTML) : network-first → la page se met à jour dès qu'on est en ligne
// (plus besoin d'incrémenter CACHE à chaque MAJ). Autres assets : cache-first.
// Incrémenter CACHE uniquement pour purger d'un coup l'ancien cache si besoin.
const CACHE = 'musicality-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

// Ne purge que les anciens caches de CE jeu : les autres jeux servis depuis la
// même adresse partagent le même espace de caches.
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('musicality-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  // Navigation : network-first (reçoit les MAJ en ligne), repli cache hors ligne.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {   // ne jamais mémoriser une page d'erreur
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put('./index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }
  // Autres ressources : cache-first (rapide, hors ligne), repli réseau.
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
