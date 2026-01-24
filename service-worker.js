const CACHE_NAME = 'passionis-v1';
const urlsToCache = [
  '/',
  'index.html',
  'about.html',
  'services.html',
  'jobs.html',
  'careers.html',
  'blog.html',
  'contact.html',
  'privacy-policy.html',
  'assets/css/style.css',
  'assets/js/main.js',
  'index/images/2-removebg-preview.png',
  'index/images/1-removebg-preview.png'
];

// Install event
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
      .catch((err) => console.log('Cache addAll error:', err))
  );
  self.skipWaiting();
});

// Activate event
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event - Network first, then cache
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (!response || response.status !== 200 || response.type === 'error') {
          return response;
        }
        const responseClone = response.clone();
        caches.open(CACHE_NAME)
          .then((cache) => cache.put(event.request, responseClone));
        return response;
      })
      .catch(() => {
        return caches.match(event.request)
          .then((response) => response || caches.match('index.html'));
      })
  );
});
