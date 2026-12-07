let name = prompt("Enter Your Name:");
let marks = parseInt(prompt("Enter Your Marks:"));
if (marks >= 90) {
    console.log(name, "Your Marks are: ", marks, "and Got 'A' Grade:");
}
else if (marks >= 80) {
    console.log(name, "Your Marks are: ", marks, "and Got 'B' Grade:");

}
else if (marks >= 70) {
    console.log(name, "Your Marks are: ", marks, "and Got 'C' Grade:");

}
else if (marks >= 60) {
    console.log(name, "Your Marks are: ", marks, "and Got 'D' Grade:");

}
else {
    console.log("You are Failed:");
}