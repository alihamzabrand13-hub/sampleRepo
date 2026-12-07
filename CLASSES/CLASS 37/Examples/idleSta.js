document.addEventListener("visibilitychange", function () {
  if (document.visibilityState === "visible") {
    console.log("Page is now visible");
  } else {
    console.log("Page is not Visible:");
  }
});
