// Önce ağ, olmazsa önbellek: güncellemeler hemen gelir, çevrimdışı da açılır.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(r => { const k = r.clone(); caches.open('pano').then(c => c.put(e.request, k)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
