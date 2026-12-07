const Button = document.getElementById("button");
Button.addEventListener("click", handleClick);
function handleClick(event) {
  console.log("Button clicked!", event);
}
