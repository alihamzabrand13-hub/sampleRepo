let origArr = ["Welcome to", "SKILLLS CAREER", "Institute"];
console.log(origArr);
let mappedArr = origArr.map((element) => {
  return element.split(" ");
});
console.log(mappedArr);
let flatArr = mappedArr.flat(1);
console.log(flatArr);
