let longPres = document.getElementById("long");

let PreesTim;

function dispatchLongPressEvent() {
  const LongPressEvent = new CustomEvent("long");
  longPres.dispatchEvent(LongPressEvent);
}
function startPres() {
  PreesTim = setTimeout(dispatchLongPressEvent, 1000);
}

function cancPres() {
  clearTimeout(PreesTim);
}

longPres.addEventListener("mousedown", startPres);
longPres.addEventListener("mouseup", cancPres);
longPres.addEventListener("mouseleave", cancPres);
longPres.addEventListener("touchstart", startPres);
longPres.addEventListener("touchend", cancPres);
longPres.addEventListener("touchcancel", cancPres);

longPres.addEventListener("long", function () {
  console.log("Long press Detected!");
});
