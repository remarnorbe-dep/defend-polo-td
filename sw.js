const CACHE = 'defend-polo-v13';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './island-map.jpg',
  './icon-192.png',
  './icon-512.png',
  './icons/scout.png',
  './icons/mortar.png',
  './icons/tesla.png',
  './icons/cryo.png',
  './icons/radar.png',
  './icons/stun.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).catch(() => caches.match('./index.html'))));
});
