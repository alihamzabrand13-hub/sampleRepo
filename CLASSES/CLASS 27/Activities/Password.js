function validatePassword(password) {
  let palength = password.length >= 8;
  let Uppercase = /[A-Z]/.test(password);
  let Lowercase = /[a-z]/.test(password);
  let Digit = /[0-9]/.test(password);
  return palength && Uppercase && Lowercase && Digit;
}
let password = prompt("Enter Your Password");
let Isval = validatePassword(password);
console.log("Password is Valid", Isval);
