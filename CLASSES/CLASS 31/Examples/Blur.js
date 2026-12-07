function handleFocus() {
  console.log("Input focused");
}
function handleBlur() {
  console.log("Input blurred");
}
function blurText() {
  var textInput = document.getElementById("Text");
  textInput.blur();
}
