class Employee {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}
class Manger extends Employee {
  constructor(name, age) {
    super(age);
    this.name = name;
  }
  duty() {
    console.log(`Mange the office: ${this.name} and Age ${this.age}`);
  }
}
class Deveelpoer extends Employee {
  constructor(name, age) {
    super(age);

    this.name = name;
  }
  duty() {
    console.log(`The Programmer: ${this.name} and Age ${this.age}`);
  }
}
class Sales extends Employee {
  constructor(name, age) {
    super(age);

    this.name = name;
  }
  duty() {
    console.log(`Mange Salaries: ${this.name} and Age ${this.age}`);
  }
}
const Emplobj = new Manger("Ali", "23");
const Devobj = new Deveelpoer("Hamza", "17");
const salobj = new Sales("Faizan", "34");
Emplobj.duty();
Devobj.duty();
salobj.duty();
