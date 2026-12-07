function Menber(age, hasPar) {
  if (age >= 16 || hasPar) {
    return true;
  } else {
    return false;
  }
}
let age = parseInt(prompt("Enter Your Age: "));
let pare = confirm("Do you have parent consent?");
let elig = Menber(age, pare);
console.log("You Are Eligoble: ", elig);
