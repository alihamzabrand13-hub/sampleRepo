let i = 1;
let sum = 0;
do {
    let num = parseInt(prompt("Enter the number " + i + ": "));
    if (num % 2 == 0) {
        sum += i;

    }
    i++;
} while (i <= 100);
console.log("Sum of Even numbers are: " + sum);