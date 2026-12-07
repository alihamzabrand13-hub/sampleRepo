localStorage.setItem("Apple", 2);
localStorage.setItem("Orange", 3);

let incre = 0;
let decre = 0;

let a = parseInt( localStorage.getItem("Apple"));
incre = a + 1;
let b = parseInt( localStorage.getItem("Orange"));
decre = b - 1;

localStorage.setItem("Apple", incre);
localStorage.setItem("Orange", decre);

console.log("Updated Apple:", incre);
console.log("Updated Orange:", decre);
