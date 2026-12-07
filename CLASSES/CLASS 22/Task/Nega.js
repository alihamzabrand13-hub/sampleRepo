let num = parseInt(prompt("Enter a number:"));
let sum = 0;
while (num >= 0) {
    sum += num;
     num = parseInt(prompt("Enter a number (negtaive to stop):"));

}
console.log("All numbers of Sum:", sum);