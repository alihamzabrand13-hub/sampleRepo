window.onload = function () {
  displyCoo();
};

function signUP() {
  let username = document.getElementById("userInput").value.trim();
  let email = document.getElementById("emailInput").value.trim();
  let password = document.getElementById("passInput").value.trim();

  if (!username || !email || !password) {
    alert("Please fill all fields!");
    return;
  }

  localStorage.setItem("savedUsername", username);
  localStorage.setItem("savedEmail", email);
  localStorage.setItem("savedPassword", password);

  alert("Sign Up Successfully! Now you can Log In.");
}

function LogIn() {
  let email = document.getElementById("emailInput").value.trim();
  let password = document.getElementById("passInput").value.trim();

  let oriEmail = localStorage.getItem("savedEmail");
  let oriPass = localStorage.getItem("savedPassword");

  if (email === oriEmail && password === oriPass) {
    alert("Log In Successfully!");
    cookiSave();
    displyCoo();
  } else {
    alert("Invalid E-mail or Password!");
  }
}

function Logout() {
  setCookie("username", "", { expires: new Date(0), path: "/" });
  alert("LogOut Successfully!");
  displyCoo();
}

function setCookie(name, value, options = {}) {
  let cokieStri = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;

  if (options.expires) {
    cokieStri += `; expires=${options.expires.toUTCString()}`;
  }
  if (options.path) {
    cokieStri += `; path=${options.path}`;
  }
  if (options.sameSite) {
    cokieStri += `; sameSite=${options.sameSite}`;
  }

  document.cookie = cokieStri;
}

function getCookie(name) {
  let cookies = document.cookie.split(";");
  for (let index = 0; index < cookies.length; index++) {
    let cookie = cookies[index].trim().split("=");
    if (decodeURIComponent(cookie[0]) === name) {
      return decodeURIComponent(cookie[1]);
    }
  }
  return null;
}

function cookiSave() {
  let elme =
    document.getElementById("userInput").value.trim() ||
    localStorage.getItem("savedUsername");

  let isRemember = document.getElementById("remCheck").checked;

  let cookieSetting = {
    path: "/",
    sameSite: "strict",
  };

  if (isRemember) {
    let expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 7);
    cookieSetting.expires = expiryDate;
  }

  setCookie("username", elme, cookieSetting);
}

function displyCoo() {
  let cookiesData = getCookie("username");
  if (cookiesData) {
    document.getElementById("authSection").style.display = "none";
    document.getElementById("welcomeSection").style.display = "block";
    document.getElementById("welcomeText").innerText = "Welcome, " + cookiesData;
  } else {
    document.getElementById("authSection").style.display = "block";
    document.getElementById("welcomeSection").style.display = "none";
  }
}