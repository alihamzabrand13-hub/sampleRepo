function UniquaValue(numb) {
  let uniqval = [...new Set(numb)];
  return uniqval.sort((a, b) => a - b);
}
let number = [2, 3, 4, 3, 2, 5, 6, 7];
console.log(number);
let asc = UniquaValue(number);
console.log("Numbers in Ascending Order: ", asc);
