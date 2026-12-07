window.onscroll = function () {
  var header = document.querySelector(".header");
  var text = "welcome to SKILLS CAREER";
  var scrollPositi = window.scrollY;
  var sloAni = 30;

  if (scrollPositi > 100) {
    var progress = scrollPositi / sloAni;

    var newText = "";

    for (var i = 0; i < Math.min(text.length, progress); i++) {
      newText += text[i];
    }
    header.textContent = newText;
  } else {
    header.textContent = "Scroll down to see effect";
  }
  header.style.height = Math.max(scrollPositi, 28) + "px";
};
