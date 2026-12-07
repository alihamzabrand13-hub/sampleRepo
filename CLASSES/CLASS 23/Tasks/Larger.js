function Larger() {
    let num1 = parseInt(prompt("Enter the First Integer:"));
    let num2 = parseInt(prompt("Enter the Second Integer:"));
    if (num1 >= num2) {
        console.log("First integer  Larger is:" + num1);
    }
    else {
        console.log("Second integer  Larger is:" + num2);
    }
}
Larger();