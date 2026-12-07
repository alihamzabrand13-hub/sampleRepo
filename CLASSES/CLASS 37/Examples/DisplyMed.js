navigator.mediaDevices
  .getDisplayMedia()
  .then((data) => {
    console.log(data);
    let videoTag = document.getElementById("cam");
    videoTag.srcObject = data;
  })
  .catch((err) => {
    console.log("Error Getting media devices:", err);
  });