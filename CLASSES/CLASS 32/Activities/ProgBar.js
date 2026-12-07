let progress = 0;
const innerBar = document.querySelector(".a2");

const timer = setInterval(() => {
  progress += 10;
  innerBar.style.width = progress + "%";
  console.log("Current Progress: " + progress + "%");

  if (progress >= 100) {
    clearInterval(timer);
    console.log("Progress Completed!");
  }
}, 2000);
