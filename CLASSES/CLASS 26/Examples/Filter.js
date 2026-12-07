let nums = [1, 2, 3, 4, 5];

console.log(nums);

let Even = nums.filter(function (number) {
  return number % 2 == 0;
});
console.log(Even);
