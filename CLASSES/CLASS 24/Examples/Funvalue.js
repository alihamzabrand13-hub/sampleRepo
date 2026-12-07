function Square(num) {
    num = num * num;
    console.log("Inside the function:" + num);
}
let number = 10;
Square(number);
console.log("Outside the function: " + number);