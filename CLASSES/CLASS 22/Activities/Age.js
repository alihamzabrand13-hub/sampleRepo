let age=parseInt(prompt("Enter your Age; "));
if (age <= 12) {
    console.log("You are a Child");
}
else if (age >= 13 && age <=17) {
    console.log("You are a Teeager");

}
else if (age >= 18 && age<=64) {
    console.log("You are a Adult");

}
else if (age >= 65) {
    console.log("You are a Senior");

}