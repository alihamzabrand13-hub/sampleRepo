const allSettledProm1 =  Promise.resolve("All Settked 1 resolved");
const allSettledProm2 = new Promise(
  (_, reject) => reject("All Settled 2 rejected"),
  1000,
);

Promise.allSettled([allSettledProm1, allSettledProm2])
  .then((results) => console.log("All promise Settled:", results))
  .catch((error) => console.error("Error in", error));
