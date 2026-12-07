function signUP(event) {
  let email = document.getElementById("emailInput").value;
  let password = document.getElementById("passInput").value;

  if (!email || !password) {
    alert("Please enter E-Mail and Password.");
    return;
  }

  localStorage.setItem("savedEmail", email);
  localStorage.setItem("savedPassword", password);

  alert("Sign Up Successfully! Now you can Log In.");
}

function LogIn(event) {
  let email = document.getElementById("emailInput").value;
  let password = document.getElementById("passInput").value;

  let oriEmail = localStorage.getItem("savedEmail");
  let oriPass = localStorage.getItem("savedPassword");

  if (email == oriEmail && password == oriPass && email != "") {
    alert("Log In SuccessFully:");
    sessionStorage.setItem("isLoggedIn", "true");

    document.getElementById("authBox").style.display = "none";
    document.getElementById("mainApp").style.display = "block";
    document.getElementById("welcomeText").innerText = "Welcome, " + email;

    openPage("page1");
  } else {
    alert("Invalid E-mail and Password:");
    console.warn("Invalid E-mail and Password:");
  }
}

function openPage(pageName) {
  document.getElementById("page1").style.display = "none";
  document.getElementById("page2").style.display = "none";
  document.getElementById(pageName).style.display = "block";
}

function startVideo() {
  let videoTag = document.getElementById("cam");
  videoTag.style.display = "block";

  let devOptio = {
    video: true,
    audio: true,
  };

  navigator.mediaDevices
    .getUserMedia(devOptio)
    .then((data) => {
      videoTag.srcObject = data;
    })
    .catch((error) => {
      console.log("Error getting Camera:", error);
    });
}

function startScreen() {
  let screenTag = document.getElementById("screenCam");
  screenTag.style.display = "block";

  navigator.mediaDevices
    .getDisplayMedia()
    .then((data) => {
      screenTag.srcObject = data;
    })
    .catch((error) => {
      console.log("Error sharing Screen:", error);
    });
}

function Logout(event) {
  sessionStorage.removeItem("isLoggedIn");
  alert("LogOut Successfully!");
  location.reload();
}