const duplicateArray = [1, 2, 3, 4, 2, 5, 6, 3];
console.log(duplicateArray);
const uniqueArray = duplicateArray.reduce((unique, value) => {
  if (!unique.includes(value)) {
    unique.push(value);
  }
  return unique;
}, []);
console.log(uniqueArray);
