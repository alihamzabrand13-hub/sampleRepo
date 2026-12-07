self.addEventListener("fetch", (event) => {
  event.respWith(
    caches.match(event.request).then((response) => {
      if (response) {
        return response;
      } else {
        return fetch(event.request)
          .then((res) => {
            caches.open(CHCHE_NAME).then((cache) => {
              cache.put(event.request, res.clone);
              return res;
            });
          })
          .catch((error) => {
            console.error("Fetch failed:", error);
          });
      }
    }),
  );
});
