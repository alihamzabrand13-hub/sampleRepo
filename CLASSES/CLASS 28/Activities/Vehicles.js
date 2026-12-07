class Car {
  constructor(name) {
    this._name = name;
  }
  welcome() {
    console.log(`Welcome, ${this._name}`);
  }
}
class Tpyota extends Car {
  constructor(name, model) {
    super(name);
    this._model = model;
  }
  start() {
    console.log(`${this._name}${this._model} is starting...`);
  }
}
const generalCar=new Car('Hunda');
generalCar.welcome();
carObj.welcome();
carObj.start();
