console.log(navigator.mediaDevices);

navigator.mediaDevices
  .enumerateDevices()
  .then((data) => {
    console.log(data);
  })
  .catch((err) => {
    console.log("Media Devices Error:", err);
  });

  console.log(navigator.mediaDevices.getSupportedConstraints())