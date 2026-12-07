const person = {
  name: "Hamza",
  age: 17,
  address: {
    city: "Jaranwala",
    country: "Pakistan",
  },
  getName: function () {
    return this.name;
  },
};
console.dir(person);
