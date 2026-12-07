navigator.serviceWorker
  .register('ServiceWo.js')
  .then((res) => {
    console.log("Sevice Registered", res);
  })
  .catch((error) => {
    console.log("Sevice Not Regisered", error);
  });
