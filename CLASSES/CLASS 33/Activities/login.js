function signUP(event) {
  let email = document.getElementById("emailInput").value;
  let password = document.getElementById("passInput").value;
  localStorage.setItem("savedEmail", email);
  localStorage.setItem("savedPassword", password);

  alert("Sign Up Successfully! Now you can Log In.");
}
function LogIn(event) {
  let email = document.getElementById("emailInput").value;
  let password = document.getElementById("passInput").value;

  let oriEmail = localStorage.getItem("savedEmail");
  let oriPass = localStorage.getItem("savedPassword");

  if (email == oriEmail && password == oriPass) {
    alert("Log In SuccessFully:");
  } else {
    console.warn("Invalid E-mail and Password:");
  }
}
function Logout(event) {
  localStorage.removeItem("savedEmail");
  localStorage.removeItem("savedPassword");

  alert("LogOut Successfully!");
}
