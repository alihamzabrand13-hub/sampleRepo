let origArr = ["Welcome to", "SKILLLS CAREER", "Institute"];
console.log(origArr);
let mappedArr = origArr.map((element) => {
  return element.split(" ");
});
console.log(mappedArr);