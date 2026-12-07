const promi1 = Promise.resolve("Promise 1 Resolved");
const promi2 = new Promise((_, reject) =>
  setTimeout(() => reject("Promise 2 rejected"), 100),
);
Promise.all([promi1, promi2])
  .then((results) => console.log("All Promises resolved:", results))
  .catch((error) => console.error("At least one promise Rejected:", error));
