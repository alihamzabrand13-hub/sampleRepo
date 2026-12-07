const user = {
  id: 1,
  username: "Hafsa Hamza",
  age: 27,
};
localStorage.setItem("user", JSON.stringify(user));

const storedUserstr = localStorage.getItem("user");

const storedUser = JSON.parse(storedUserstr);

console.log('Stored User:',storedUser);
