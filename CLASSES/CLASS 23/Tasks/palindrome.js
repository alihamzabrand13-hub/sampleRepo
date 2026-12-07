function Palindrome() {
    let string = prompt("Enter a Sentence: ");
    var reverse = "";
    for (let i = string.length - 1; i >= 0; i--) {
        reverse += string[i];
    }
    if (string == reverse) {
        console.log("string is a palindrome:");
    }
    else {
        console.log("string is Not a palindrome:");

    }

}
Palindrome();
