window.onload = function () {
  var confiMessage = "Your Post has been Published!";
  document.getElementById("confirmation-message").innerText=confiMessage;
};

var selectItme = { id: 123, name: "Product Name", price: 50 };

localStorage.setItem("shoppingCart", JSON.stringify(selectItme));

var authToken = "examlealihamza";
sessionStorage.setItem("authToken", authToken);

var notification = document.getElementById("notification");
notification.style.display = "block";

setTimeout(function () {
  notification.style.display = "none";
}, 500);
