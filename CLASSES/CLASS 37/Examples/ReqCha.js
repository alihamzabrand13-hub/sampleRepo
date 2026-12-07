let permiRequest = {
  name: "camera",
};

navigator.permissions
  .query(permiRequest)
  .then((response) => {
    response.addEventListener("change", () => {
      console.log("Permission changed");
    });
    if (response.state == "granted") {
      console.log("Camera access granted");
    } else {
      requestForPermission();
    }
  })
  .catch((error) => {
    console.log(error);
  });
