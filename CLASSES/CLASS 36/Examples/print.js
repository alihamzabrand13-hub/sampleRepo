document.getElementById("print").addEventListener("click", function () {
  document.querySelector(".print-only").style.display = "block";
  window.print();
});

window.onbeforeprint = function () {
  console.log("Before printing...");
};
window.onafterprint = function () {
  console.log("After printing...");
};
