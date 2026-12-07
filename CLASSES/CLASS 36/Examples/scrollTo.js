let backTopbtn = document.getElementById("backTop");

backTopbtn.style.display = "none";

window.onscroll = () => {
  if (window.scrollY > 500) {
    backTopbtn.style.display = "block";
  } else {
    backTopbtn.style.display = "none";
  }
  backTopbtn.addEventListener("click", (event) => {
    let scrollSet = {
      top: 0,
      behavior: "smooth",
    };
    window.scrollTo(scrollSet);

    event.target.style.display = "none";
  });
};
