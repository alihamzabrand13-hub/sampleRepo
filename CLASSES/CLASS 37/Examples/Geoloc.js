document.getElementById("location").addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log("Latitude:", position.coords.latitude);
        console.log("Longitude:", position.coords.longitude);
      },
      (error) => {
        if (error.code === 1) {
          console.log("User denied the request for Geolocation.");
        } else {
          console.log(
            "An error occurred while retrieving location:",
            error.message,
          );
        }
      },
    );
  } else {
    console.log("Geolocation is not supported");
  }
});

if ("geolocation" in navigator) {
  console.log("Geolocation is supported");
} else {
  console.log("Geolocation is not supported");
}
