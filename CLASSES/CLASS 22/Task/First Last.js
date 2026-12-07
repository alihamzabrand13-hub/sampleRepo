let num = parseInt(prompt("Enter your Digits"));
let firstnum;
let lastnum;
lastnum = num % 10;
firstnum = num;
while (num >= 10) {
    firstnum = firstnum / 10;
}
console.log("First Digit is:" + firstnum);
console.log("Last Digit is:" + lastnum);

