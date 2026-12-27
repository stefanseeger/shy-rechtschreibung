/**
 * Entdecker-Checker — Service Worker (Network-First with Offline Cache Fallback)
 * Always tries to fetch fresh online data first; falls back to the offline cache
 * whenever the network is unavailable or fails.
 */

const CACHE_NAME = 'entdecker-checker-v1';

const APP_SHELL_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './css/styles.css',
  './js/app.js',
  './js/animals-svg.js',
  './js/audio.js',
  './js/data.js',
  './js/minigames.js',
  './js/qrcode.js',
  './js/savanna.js',
  './js/share.js',
  './js/storage.js',
  './js/theme-animals-svg.js',
  './js/themes.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL_URLS))
      .catch(() => {
        // Don't block installation if an individual optional asset fails
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

function isCacheableExternalFont(url) {
  return url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com';
}

async function networkFirst(request, { isSameOrigin, isNavigation }) {
  const cache = await caches.open(CACHE_NAME);

  try {
    // Always try to get fresh online data first
    const fetchRequest = isSameOrigin
      ? new Request(request, { cache: 'no-cache' })
      : request;
    const networkResponse = await fetch(fetchRequest);

    if (networkResponse && (networkResponse.ok || networkResponse.type === 'opaque')) {
      cache.put(request, networkResponse.clone()).catch(() => {});

      // For same-origin versioned assets (e.g. app.js?v=45), also keep the clean pathname fresh
      if (isSameOrigin && networkResponse.ok) {
        const url = new URL(request.url);
        if (url.search) {
          const cleanUrl = `${url.origin}${url.pathname}`;
          cache.put(cleanUrl, networkResponse.clone()).catch(() => {});
        }
      }
    }
    return networkResponse;
  } catch {
    // Offline or network failed -> fall back to cache
    const exactMatch = await cache.match(request);
    if (exactMatch) return exactMatch;

    const looseMatch = await cache.match(request, { ignoreSearch: true });
    if (looseMatch) return looseMatch;

    if (isNavigation) {
      const fallbackIndex = await cache.match('./index.html', { ignoreSearch: true });
      if (fallbackIndex) return fallbackIndex;
    }

    return new Response('Offline — keine zwischengespeicherten Daten verfügbar.', {
      status: 503,
      statusText: 'Service Unavailable',
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  const isSameOrigin = url.origin === self.location.origin;
  if (!isSameOrigin && !isCacheableExternalFont(url)) return;

  const isNavigation = request.mode === 'navigate';
  event.respondWith(networkFirst(request, { isSameOrigin, isNavigation }));
});
