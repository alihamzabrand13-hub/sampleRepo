navigator.mediaDevices.ondevicechange = () => {
  console.log("Device Chaged:");
};

let devOptions = {
  video: true,
  audio: false,
};
navigator.mediaDevices
  .getUserMedia(devOptions)
  .then((data) => {
    console.log(data);
    let videoTag = document.getElementById("cam");
    videoTag.srcObject = data;
  })
  .catch((err) => {
    console.log("Error Getting media devices:", err);
  });
