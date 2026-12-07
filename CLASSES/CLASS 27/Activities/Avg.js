let numbers = [];
for (let i = 1; i <=10; i++) {
  let num = parseInt(prompt("Enter the Numbers: " + i + " "));
  numbers.push(num);
}
console.log(numbers);
let avg = numbers
.filter((num) => num % 2 == 0)
.map((num) => num * num)
.reduce((sum, num) => sum + num /3)
console.log("Average of Elemeents: ", avg);
