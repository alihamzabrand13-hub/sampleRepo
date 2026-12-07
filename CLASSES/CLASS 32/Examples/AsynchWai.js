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
        reject("Failed to  post Data");
      }
    }, 1000);
  });
}
async function fetchHand() {
  try {
    const userData = await fetchUserData(1);
    console.log(userData);

    const postData=await fetchPostDat(101);
    console.log(postData);
    
  } catch (error) {
    console.error("Error:", error);
  }
}
fetchHand();
