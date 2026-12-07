const fetchData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = false;
    });
    if (success) {
      resolve("Data suuccessfully fetched");
    } else {
      reject("Failed To fetch Data");
    }
  }, 200);
};
console.log("start");
fetchData().then((data) => {
    console.log("Success:", data);
}).catch((error) => {
    console.error("Error:", error);
}).finally(() => {
    console.log("Task Completed");
});
