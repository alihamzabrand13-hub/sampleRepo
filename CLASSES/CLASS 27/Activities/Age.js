function isAdult(age) {
  return age >= 18;
}
for (let i = 1; i <= 2; i++) {
  let name = prompt("Enter Your Name: " + i + " ");
  let age = parseInt(prompt("Enter your Age:  " + i + " "));
  console.log(name);
  console.log(age);
  if (isAdult(age)) {
    console.log(name + "is an Adult: ");
  } else {
    console.log(name + "is not an Adult: ");
  }
}
