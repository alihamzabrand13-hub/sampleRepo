function syncDemand() {
  if ("serviceWorker" in navigator && "SyncManager" in window) {
    navigator.serviceWorker.ready.then((res) => {
      res.sync.register("syncData");
    });
  } else {
    console.log("Background Sync is not Supported");
  }
}
syncDemand();