function Table() {
  let elem = document.getElementById("t1");
  let row = elem.insertRow();
  let cell1 = row.insertCell();
  let cell2 = row.insertCell();
  cell1.innerText = "Apple";
  cell2.innerText = "Banana";
}
