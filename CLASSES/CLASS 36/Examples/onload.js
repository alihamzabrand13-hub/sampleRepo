window.onload = function () {
  setTimeout(function () {
    var user = { name: "Ali Hamza Hafsa" };
    var welMesage = "Welcome, " + user.name + "!";
    document.getElementById("Welcome").innerText = welMesage;
  }, 200);
};
