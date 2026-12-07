let num = parseInt(prompt("Enter a number:"));
let digi =0;
let word = 0;
let orig = num;
if (num < 0 || num > 9999) {
    console.log("Numbers out off range:");
}
while (num > 0) {
    digi = num % 10;
    word = word * 10 + digi;
   num=Math.floor( num / 10);
}
console.log("digits in words: " + word);
while (word > 0) {
    digi = word % 10;
    if (digi == 0) {
        console.log("zeo");
    }
    else if (digi == 1) {
        console.log("One");
    }
    else if (digi == 2) {
        console.log("Two");
    }
    else if (digi == 3) {
        console.log("Three");
    }
    else if (digi == 4) {
        console.log("Four");
    }
    else if (digi == 5) {
        console.log("Five");
    }
    else if (digi == 6) {
        console.log("Six");
    }
    else if (digi == 7) {
        console.log("Seven");
    }
    else if (digi == 8) {
        console.log("Eight");
    }
    else if (digi == 9) {
        console.log("Nine");
    }
   word=Math.floor (word / 10);
}