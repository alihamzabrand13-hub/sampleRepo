function Person(User) {
  console.group("User");
  console.log("Name:", User.Name);
  console.log("Age:", User.age);
  console.log("Interests", User.interest);
  console.groupEnd();
}

const person = {
  Name: "Hamza",
  age: 17,
  interest: ["Programming", "Poetry"],
};
