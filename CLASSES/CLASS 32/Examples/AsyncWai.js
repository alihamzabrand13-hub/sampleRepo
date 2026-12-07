async function fetchUserData(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = true;
      if (success) {
        resolve(`User data for ID ${userId}`);
      } else {
        reject("Failed to fetch Data");
      }
    }, 1500);
  });
}
async function fetchPostDat(postId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = true;
      if (success) {
        resolve(`Post data for ID ${postId}`);
      } else {
        reject("Failed to fetch Data");
      }
    }, 1000);
  });
}
fetchUserData(1).then((data) => {
  console.log(data);
});

fetchPostDat(101).then((data) => {
  console.log(data);
});
