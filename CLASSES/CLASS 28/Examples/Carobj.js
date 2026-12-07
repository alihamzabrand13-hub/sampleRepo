var car = {
  brand: "BMW",
  model: "Model S",
  yaer: 2026,
  charging: 85,
  feautures: ["GPS", "Blueth", "Camera"],
  owner: {
    firstname: "Hamza",
    lastName: "Falik",
    age: 15,
  },
  start: function () {
    console.log("The car is startng...");
  },
};
console.log(car.feautures);
console.log(car.owner.firstname);
car.start();
