const CHCHE_NAME = "sc-v3";
const saveUrls = [
  "E2.html",
  "E1.css",
  "API.js"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CHCHE_NAME).then((cache) => cache.addAll(saveUrls)),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheData) => {
      return Promise.all(
        cacheData
          .filter((name) => {
            return name !== CHCHE_NAME;
          })
          .map((old) => {
            caches.delete(old);
          }),
      );
    }),
  );
});
