const double = (x) => x * 2;
const add = (x) => x + 5;
const square = (x) => x * x;


const processNumber = (...functionsList) => {
    let number = 2;
    for (let i = 0; i < functionsList.length; i++) {
        console.log(functionsList[i](number))
    }
}
processNumber(double, add, square);