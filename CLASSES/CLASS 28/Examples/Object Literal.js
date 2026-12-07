var person = {
  username: "Hamza",
  age: 17,
  isStu: true,
  greet: function () {
    console.log(`Welcom ${this.username} tp SKILLS CAREER`);
  },
};
console.log(person.username);
console.log(person.age);
person.greet();
