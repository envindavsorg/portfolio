// L'ancien site installait un service worker. Celui-ci le remplace chez les
// visiteurs qui l'ont encore, vide ses caches et se désinstalle.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.map((key) => caches.delete(key)))
      )
      .then(() => self.registration.unregister())
  );
});
