let sum = 0;
let numbs = [];
for (let i = 0; i < 5; i++) {
  let num = parseInt(prompt("Enter the Number: " + i + " "));
  numbs.push(num);
  sum += numbs[i];
}
console.log("Sum of 5 Numbers is: " + sum);
