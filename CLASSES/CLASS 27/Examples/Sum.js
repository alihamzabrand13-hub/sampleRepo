let numbers = [1, 2, 3, 4, 5];
console.log(numbers);
let sum = numbers.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
  0,
);
console.log(sum);
