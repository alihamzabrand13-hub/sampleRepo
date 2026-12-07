self.addEventListener("sync", (event) => {
  if (event.tag === "syncData") {
    event.waitUntil(syncData());
  }
});
function syncData() {
  fetch("https://catfact.ninja/fact")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Sync Failed");
      }
      return response.json();
    })
    .then((data) => {
      console.log("Data snced Successfully:", data);
    })
    .catch(function (error) {
      console.error("Sync Failed", error);
    });
}

