let num = parseInt(prompt("Enter the Digits: "));
let count = 0;
console.log("digits are: "+num);
while (num > 0) {
    num = Math.floor(num / 10);
    count++;
}

console.log("Total Number of Digits Are: ", +count);