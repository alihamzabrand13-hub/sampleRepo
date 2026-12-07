var box = document.getElementById("box");

function animateBox(timestamp) {
  box.style.left = timestamp / 10 + "px";

  requedtId = window.requestAnimationFrame(animateBox);
}

var requedtId = window.requestAnimationFrame(animateBox);

function stopAnimation() {
  window.cancelAnimationFrame(requedtId);
}
