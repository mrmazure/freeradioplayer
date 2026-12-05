/* PLAYER MRMAZURE v5.2 - SERVICE WORKER (application installable / installable app)
   Ne pas modifier / do not edit.

   - Réseau d'abord : vos modifications (config, images, page) s'affichent tout de suite.
     Network first: your changes (config, images, page) show up right away.
   - Copie de secours hors connexion de la page, des styles, scripts et images.
     Offline fallback copy of the page, styles, scripts and images.
   - Le flux audio, le titrage et les pochettes ne passent JAMAIS par ici.
     The audio stream, now playing and covers NEVER go through here. */
var CACHE = 'mrmazure-v5.2';
var SHELL = ['./', 'index.html', 'config/config.js', 'config/theme.css', 'img/nocover.png'];
var KINDS = ['document', 'style', 'script', 'image', 'manifest'];

self.addEventListener('install', function (e) {
    e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () { }));
    self.skipWaiting();
});

self.addEventListener('activate', function (e) {
    e.waitUntil(caches.keys().then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k.indexOf('mrmazure-') === 0 && k !== CACHE; })
            .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
    var req = e.request;
    var url = new URL(req.url);
    // Uniquement les fichiers du player (même site), jamais l'audio, les API ou les requêtes partielles
    if (req.method !== 'GET' || url.origin !== location.origin || req.headers.has('range')) return;
    if (req.mode !== 'navigate' && KINDS.indexOf(req.destination) < 0) return;

    e.respondWith(fetch(req).then(function (res) {
        if (res.ok && res.type === 'basic') {
            var copy = res.clone();
            caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
    }).catch(function () {
        return caches.match(req, { ignoreSearch: true }).then(function (hit) {
            return hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error());
        });
    }));
});
