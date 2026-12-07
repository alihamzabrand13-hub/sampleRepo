let sum = 0;
let numbs = [];
for (let i = 0; i < 10; i++) {
  let num = parseInt(prompt("Enter the Number: " + i + " "));
  numbs.push(num);
}
for (let i = 0; i < numbs.length; i++) {
  sum += numbs[i];
}
let avg = sum / numbs.length;
console.log("The Average of 10 Numbers is: ", avg);
