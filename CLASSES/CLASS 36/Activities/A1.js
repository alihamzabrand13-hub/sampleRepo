window.onload = function () {
  let isLoggedIn = sessionStorage.getItem("isLoggedIn");
  let savedEmail = localStorage.getItem("savedEmail");

  if (isLoggedIn === "true") {
    document.getElementById("welcomeNote").innerText = "Welcome, " + savedEmail;
  } else {
    document.getElementById("welcomeNote").innerText = "Welcome, Guest";
    if (window.location.href.includes("welcome.html")) {
      window.location.href = "index.html";
    }
  }
};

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
    sessionStorage.setItem("isLoggedIn", "true");
    alert("Log In SuccessFully:");
    window.location.href = "welcome.html";
  } else {
    console.warn("Invalid E-mail and Password:");
  }
}

function goBack() {
  window.history.back();
}

function goForward() {
  window.history.forward();
}

function goClosed() {
  window.close();
}

function Logout(event) {
  let check = confirm("Are you sure you want to Logout?");
  if (check) {
    sessionStorage.removeItem("isLoggedIn");
    alert("LogOut Successfully!");
    window.location.href = "index.html";
  }
}