function SumFlate(arr) {
  let Flatearr = arr.flat(2);
  let sum = Flatearr.reduce((acc, curr) => acc + curr, 0);
  return sum;
}
let multiarr = [1, [3, 4], 8, [(2, 5)]];
console.log("Multi Array is: ",multiarr)
let result = SumFlate(multiarr);
console.log("Sum of Flate Array is:", result);
