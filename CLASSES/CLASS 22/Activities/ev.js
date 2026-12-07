let evencou = 0;
let oddcou = 0;
for (let i = 1; i <= 10; i++) {
    let num = parseInt(prompt("Enter the  Intger "+i+": "));

    if (num % 2 == 0) {
        evencou++;
    }
    else {
        oddcou++;
    }
}
console.log("Total Even numbers is: " + evencou);
console.log("Total Odd numbers is: " + oddcou);
