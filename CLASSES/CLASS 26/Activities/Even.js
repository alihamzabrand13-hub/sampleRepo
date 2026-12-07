function Arrays(arry) {
  let num = [];
  for (let i = 0; i < arry.length; i++) {
    if (arry[i] % 2 === 0) {
      num.push(arry[i]);
    }
  }
  return num;
}
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

console.log("Even Elements: ", Arrays(numbers));
