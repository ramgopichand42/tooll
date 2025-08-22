const CACHE_NAME = 'typing-ecosystem-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/tutorials.html',
  '/practice.html',
  '/test.html',
  '/progress.html',
  '/assets/style.css',
  '/assets/main.js'
];
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
