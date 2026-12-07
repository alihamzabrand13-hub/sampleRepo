sessionStorage.setItem("username", "Dark Life");
sessionStorage.setItem("age", 17);

let usrname = sessionStorage.getItem("username");
let age = parseInt(sessionStorage.getItem("age"));

console.log(usrname)
console.log(age)

console.log(sessionStorage.key(0))

console.log(sessionStorage.length)

const user = {
  id: 1,
  usrname: "Dark life",
  age: 17,
};

sessionStorage.setItem("user", JSON.stringify(user));

const storedUserstr = sessionStorage.getItem("user");

const storedUser = JSON.parse(storedUserstr);

console.log("Stored User:", storedUser);

console.log("Object ID=>", storedUser.id);
console.log("Object Userame=>", storedUser.usrname);
