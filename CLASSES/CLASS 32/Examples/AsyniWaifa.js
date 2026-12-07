async function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = false;
      if (success) {
        resolve("Data successfully fetched:");
      } else {
        reject("Failed to fetch data:");
      }
    }, 200);
  });
}
async function fetchHand() {
  try {
    const data = await fetchData();
    console.log("Success:", data);
    console.log("Change Success UI");
  } catch (error) {
    console.error("Error:", error);
    console.log("Change error UI:");
  }
}
fetchHand();
