const nesstedArrays = [
  [1, 2, 3],
  [4, 5],
  [6, 7, 8],
];
console.log(nesstedArrays);
const combinedArray = nesstedArrays.reduce((newArray, currentArray) => {
  return newArray.concat(currentArray);
}, []);
console.log(combinedArray);
