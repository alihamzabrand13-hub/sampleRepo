document.getElementById("notify").addEventListener("click", () => {
  if ("Notification" in window) {
    Notification.requestPermission().then((Permission) => {
      if (Permission === "granted") {
        let options = {
          body: "Invest in Yourself",
          icon:"./Images/image.png",
          data: { uData: "Welcome Back" },
          tage: "Welcome",
        };
        let notify = new Notification("SKILLS CAREER", options);
        notify.addEventListener("click", (event) => {
          console.log(event.currentTarget.data);
        });
      } else {
        console.log("No Permission granted");
      }
    });
  }
});
