const racprom1 = new Promise((resolve) =>
  setTimeout(() => resolve("Promise 1 wins"), 500),
);
const racprom2 = new Promise((resolve) =>
  setTimeout(() => resolve("Promise 2 wins"), 1000),
);

Promise.race([racprom1, racprom2])
  .then((winner) => console.log("Winner:", winner))
  .catch((error) => console.error("Error in the winning promise:", error));
