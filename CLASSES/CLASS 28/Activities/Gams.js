class Chracter {
  constructor(name, health) {
    this.name = name;
    this.health = health;
  }
}
class Warrior extends Chracter {
  constructor(name, health) {
    super(name, health);
  }
  display() {
    console.log(`The Attack of ${this.name} and Remains Health ${this.health}`);
  }
}
class Wizard extends Chracter {
  constructor(name, health) {
    super(name, health);
  }
  display() {
    console.log(`The Attack of ${this.name} and Remains Health ${this.health}`);
  }
}
class Rogue extends Chracter {
  constructor(name, health) {
    super(name, health);
  }
  display() {
    console.log(`The Attack of ${this.name} and Remains Health ${this.health}`);
  }
}
const wirobj = new Wizard("Wolf", "40");
const wizobj = new Wizard("Lion", "20");
const rogobj = new Rogue("Monkey", "60");
wirobj.display();
wizobj.display();
rogobj.display();
