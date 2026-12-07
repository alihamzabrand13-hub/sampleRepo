let numbs = [];
let squ = 0;
for (let i = 0; i < 10; i++) {
  let num = parseInt(prompt("Enter the Number: " + i + " "));
  numbs.push(num);
}
console.log(numbs);
for (let i = 0; i < numbs.length; i++) {
  squ += numbs[i] * numbs[i];
}
console.log("THe sum of  square of 10 Numbers is: " + squ);
