function CreateMultiplier(factor) {
    return function (number) {
        return number * factor;
    };
}
const double = CreateMultiplier(2);
const triple = CreateMultiplier(3);

const result1 = double(4);
const result2 = triple(4);

console.log(result1);
console.log(result2);