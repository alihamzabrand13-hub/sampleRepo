function RemoveReverse() {
    let string = prompt("Enter a Sentence:");
    var space = "";
    var reverse = "";
    for (let i = 0; i < string.length; i++) {
        if (string[i] != ' ') {
            space += string[i];
        }
    }
    for (let i = string.length - 1; i >= 0; i--) {
        reverse += string[i];
    }
    console.log("Remove Sapces of a Sentence :" +space);
    console.log("The sentence is Reverse: " + reverse)
}
RemoveReverse();