localStorage.setItem("username", "Hafsa Hamza");
localStorage.setItem("age", 19);

let username = localStorage.getItem("username");
let age = parseInt(localStorage.getItem("age"));
console.log(username);
console.log(age);

localStorage.removeItem("age");
let a = localStorage.getItem("username");
let b = parseInt(localStorage.getItem("age"));
console.log(a);
console.log(b);
