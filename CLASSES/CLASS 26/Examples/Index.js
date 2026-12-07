let numbs = [1, 3, 4, 5, 2];

console.log(numbs);

let firsteven = numbs.find(function (number) {
  return number % 2 === 0;
});
console.log(firsteven);

let nums = [1, 3, 4, 5, 2];

console.log(numbs);

let indexfirsteven = numbs.findIndex(function (number) {
  return number % 2 == 0;
});
console.log(indexfirsteven);
