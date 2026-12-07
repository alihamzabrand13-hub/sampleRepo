let numbs = [];
for (let i = 0; i < 10; i++) {
  let num = parseInt(prompt("Enter the Number: " + i + " "));
  numbs.push(num);
}
console.log(numbs);
for (let i = 0; i < numbs.length; i++) {
  let squ = numbs[i] * numbs[i];
  console.log("THe square " + numbs[i] + " is: " + squ);
}
