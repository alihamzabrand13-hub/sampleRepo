function Calculater() {
    let a = parseFloat(prompt("Enter the First Number: "));
    let oper = prompt("Enter the operator (+,-,*,/,^): ");
    let b = parseFloat(prompt("Enter the Second  Number: "));

    let result;
    if (oper == "+") {
        result = add(a, b);
        console.log("Sum of Two numbers is: " + result);
    }

    else if (oper == "-") {
        result = subtract(a, b);
        console.log("Subtaction of Two numbers is: " + result);
    }
    else if (oper == "*") {
        result = Multiply(a, b);
        console.log("Multiply of Two numbers is: " + result);
    }

    else if (oper == "/") {
        result = Divide(a, b);
        console.log("Division of Two numbers is: " + result);
    }
    else if (oper == "^") {
        result = Power(a, b);
        console.log("Power of Two numbers is: " + result);
    }
    else {
        result = "Invalid";
    }
}
Calculater();
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function Multiply(a, b) {
    return a * b;
}

function Divide(a, b) {
    return a / b;
}

function Power(a, b) {
    return Math.pow(a, b);
}



