navigator.storage
  .estimate()
  .then(function (estimate) {
    console.log("Storage Useage:", estimate.usage);
    console.log("Storage Quota:", estimate.quota);
  })
  .catch(function (error) {
    console.error("Error getting storage estimate:", error);
  });
navigator.storage
  .persist()
  .then(function (persistant) {
    if (persistant) {
      console.log("Storage is now persistent.");
    } else {
      console.log("Storage could not be made persistent.");
    }
  })
  .catch(function (error) {
    console.error("Error requesting persistent storage:", error);
  });
navigator.storage
  .persisted()
  .then(function (persistant) {
    if (persistant) {
      console.log("Storage is currently persistent.");
    } else {
      console.log("Storage is not currently persistent.");
    }
  })
  .catch(function (error) {
    console.error("Error checking persistent storage:", error);
  });
