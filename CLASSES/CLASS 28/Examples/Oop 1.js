class Car {
  constructor(make, model) {
    this._make = make;
    this._model = model;
  }
  displayInfo() {
    console.log(`Make: ${this._make}, Model: ${this._model}`);
  }
}
const myCar = new Car("Tpyota", "Camry");
myCar.displayInfo();
console.log(myCar._make);
