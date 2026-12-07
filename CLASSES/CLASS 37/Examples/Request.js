
let permiRequest = {
  name: "camera",
};

navigator.permissions
  .query(permiRequest)
  .then((response) => {
    if (response.state == "granted") {
      console.log("Camera access granted");
    } else {
      requestForPermission();
    }
  })
  .catch((error) => {
    console.log(error);
  });
