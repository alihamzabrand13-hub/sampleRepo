let numbs = [];
let positive = 0;
let negative = 0;
let zero = 0;
for (let i = 0; i <= 10; i++) {
  let num = parseInt(prompt("Enter the Number: " + i + " "));
  numbs.push(num);
}
console.log(numbs);
for (let i = 0; i < numbs.length; i++) {
  if (numbs[i] > 0) {
    positive++;
  } else if (numbs < 0) {
    negative++;
  } else {
    zero++;
  }
}
console.log("Total Positive Numbers: " + positive);
console.log("Total negative Numbers: " + negative);
console.log("Total Zero Numbers: " + zero);
