let numbers = [];
for (let i = 0; i < 5; i++) {
  let num = parseInt(prompt("Enter the NUmber: " + i + ""));
  numbers.push(num);
}
console.log(numbers);
let sum = numbers.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
  0,
);
console.log("sum of all elements: ",sum);
