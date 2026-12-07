function Age(age) {
    if (age >= 13 && age <= 19) {
        console.log("You are an Teenager:")
    }
    else if (age > 19) {
        console.log("You are an Adult:");
    }
    else {
        console.log("You are not Teenager and Adult:");
    }
}

let age = parseInt(prompt("Enter Your age:"));
Age((age));