// JanSetu Service Worker
// This file is the entry point. vite-plugin-pwa generates the actual caching SW.
// Keep this file for manual registration fallback.

const CACHE_NAME = 'jansetu-v1';
const OFFLINE_URL = '/offline.html';

const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/favicon.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // Skip non-GET and API requests — always network for those
  if (event.request.method !== 'GET') return;
  if (event.request.url.includes('/api/')) return;
  if (event.request.url.includes('firebaseapp.com')) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request)
        .then((response) => {
          // Cache successful HTML/JS/CSS responses
          if (
            response.ok &&
            (event.request.destination === 'document' ||
             event.request.destination === 'script' ||
             event.request.destination === 'style')
          ) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => {
          // Offline fallback for navigation requests
          if (event.request.destination === 'document') {
            return caches.match('/') || new Response('Offline', { status: 503 });
          }
          return new Response('', { status: 503 });
        });
    })
  );
});
