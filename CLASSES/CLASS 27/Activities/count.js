function Count() {
  let Multiarr = [
    "Banana",
    ["Apple", "Orange", "Mango"],
    ["Orange", "Banana", "Grape"],
  ];
  console.log(Multiarr);
  let Flatearr = Multiarr.flat(1);
  console.log(Flatearr);
  let coun = Flatearr.reduce((acc, curr) => {
    if (acc[curr]) {
      acc[curr] = acc[curr] + 1;
    } else {
      acc[curr] = 1;
    }
    return acc;
  }, {});
  return coun;
}
let res = Count();
console.log("The Elements count is: ", res);
