document.addEventListener("DOMContentLoaded", function () {
  var formEle = document.getElementById("form");
  var inpEle = document.getElementById("inputField");

  formEle.addEventListener("submit", function (event) {
    event.preventDefault();
    console.log("Form submitted!");
  });

  formEle.addEventListener("reset", function () {
    console.log("Form reset!");
  });

  inpEle.addEventListener("change", function () {
    console.log("Input value changed!", inpEle.value);
  });

  inpEle.addEventListener("focus", function () {
    console.log("Input field focused!");
  });

  inpEle.addEventListener("blur", function () {
    console.log("Input Field blured!");
  });

  inpEle.addEventListener("input", function (event) {
    console.log("Input detected:", event.target.value);
  });
});
