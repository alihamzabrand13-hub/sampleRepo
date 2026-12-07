var outerwidth = document.getElementById("outerWidth");
var screenWidth = document.getElementById("screeWidth");
var modeMess = document.getElementById("modeMess");

outerwidth.textContent = window.outerWidth;
screenWidth.textContent = window.screen.width;
console.log(window.outerWidth, window.screen.width);

var isFullScree = window.outerWidth === window.screen.width;

if (isFullScree) {
  modeMess.textContent = "You are currently in fullscreen.";
} else {
  modeMess.textContent = "You are currently in standard browser window.";
}
