function isPositiveEven(number) {
  return  number > 0 && number % 2 === 0;
}
let num = parseInt(prompt("Enter a number: "));
let res = isPositiveEven(num);
console.log("Number Is Positive and Even: ", res);
