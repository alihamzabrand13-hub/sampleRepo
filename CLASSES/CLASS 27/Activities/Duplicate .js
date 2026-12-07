function Duplicate(arr) {
  let Flatearr = arr.flat(2);
  return [...new Set(Flatearr)];
}
let multiarr = [2, [3, 4, 3], 5, [4, 7, 4]];
console.log("Array is: ",multiarr);
let res = Duplicate(multiarr);
console.log("Falte Array is: ", res);
