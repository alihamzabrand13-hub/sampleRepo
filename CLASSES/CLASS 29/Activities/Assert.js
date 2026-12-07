function Factorial(num) {
  let factorial = 1;
  for (let i = 2; i <= num; i++) {
    factorial = factorial * i;
  }
  return factorial;
}

let num = parseInt(prompt("Enter the Number:"));
let res = Factorial(num);
console.log("Factorial of", num, "is: ",res);
console.assert(Factorial(5) === 120, "Test Failed:");
