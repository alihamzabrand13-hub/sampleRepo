let arr1 = [];
for (let i = 1; i <= 3; i++) {
  let num = parseInt(prompt("Enter the Array 1 - Numbers: " + i + " "));
  arr1.push(num);
}
let arr2 = [];
for (let i = 1; i <= 3; i++) {
  let num = parseInt(prompt("Enter the Array 2 - Numbers: " + i + " "));
  arr2.push(num);
}
console.log(arr1);
console.log(arr2);
let compare =
  arr1.length === arr2.length &&
  arr1.every((num, index) => num === arr2[index]);
if (compare) {
  console.log("Boths Array are same: ", compare);
} else {
  console.log("Boths Array are not same: ");
}
