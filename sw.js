self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('vsi-prof-small-logo-genskabt-v1').then(cache => cache.addAll([
      './',
      './index.html',
      './styles.css',
      './app.js',
      './manifest.json',
      './logo.png',
      './icons/icon-192.png',
      './icons/icon-512.png'
    ]))
  );
});
self.addEventListener('fetch', event => {
  event.respondWith(caches.match(event.request).then(res => res || fetch(event.request)));
});
