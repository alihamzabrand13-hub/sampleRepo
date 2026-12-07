let openbtn = document.querySelector(".btn");

openbtn.addEventListener("click", () => {
  window.open("https://www.google.com", "_blank", "width=600, height=400");
  setTimeout(() => {
    window.close();
  }, 5000);
});
