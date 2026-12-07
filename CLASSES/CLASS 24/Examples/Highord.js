function PerformOperation(operation, x, y) {
    return operation(x, y);
}
function add(x, y) {
    return x + y;
}
function Multiply(x, y) {
    return x * y;
}
const result1 = PerformOperation(add, 5, 3);
const result2 = PerformOperation(Multiply, 4, 2);

console.log(result1);
console.log(result2);