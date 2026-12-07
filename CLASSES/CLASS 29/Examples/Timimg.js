function Calculate() {
  let result = 0;
  for (let i = 0; i < 100000; i++) {
    result += Math.sqrt(i);
  }
  console.log("Result of complex oparation:", Math.round(result));
}
function mathCal() {
  console.time("Complex Operation");
  Calculate();
  console.timeEnd("Complex Operation");
}
mathCal();
