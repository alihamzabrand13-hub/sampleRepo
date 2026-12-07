const anyProm1 = new Promise((resolve) =>
  setTimeout(() => resolve("Any 1 wins"), 1000),
);
const anyProm2 = new Promise((resolve) =>
  setTimeout(() => resolve("Any 2 wins"), 500),
);

Promise.any([anyProm1, anyProm2])
  .then((winner) => console.log("Any promise resolved:", winner))
  .catch((error) => console.error("Error:", error));
