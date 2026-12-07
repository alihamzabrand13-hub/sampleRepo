function sendData() {
  var interset1 = document.getElementById("box1");
  var interset2 = document.getElementById("box2");
  var boxStatus = document.getElementById("checkboxStatus");
  boxStatus.textContent = interset1.value;

  var male = document.getElementById("radio1");
  var female = document.getElementById("radio2");
  var radioStatus = document.getElementById("radioStatus");
  radioStatus.textContent = male.checked;
  return false;
}
