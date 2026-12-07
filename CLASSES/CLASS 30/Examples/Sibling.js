const firstSibling = document.getElementById("secondSibling");

const nextSibling = firstSibling.nextElementSibling;
const previSibling = firstSibling.previousElementSibling;

if (nextSibling) {
  nextSibling.style.backgroundColor = "lightgreen";
}

if (previSibling) {
  previSibling.style.backgroundColor = "lightcoral";
}
