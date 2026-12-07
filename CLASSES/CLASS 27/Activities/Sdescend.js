function Descending(numbers) {
 return numbers.sort((a, b) => {
    return b - a;
  });
}
let number = [2, 1, 5, 3, 9];
console.log(number);
let res = Descending(number);
console.log("Arrray in Descinding Order: "+ res);
