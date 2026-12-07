class Person {
  duty() {
    console.log(`Always be Happy and make Happy others`);
  }
}
class Manger extends Person {
  duty() {
    console.log(`Manage office work`);
  }
}
class Son extends Person {
  duty() {
    console.log(`manage House work`);
  }
}
const persobj = new Person();
const mangobj = new Manger();
const homobj = new Son();
persobj.duty();
mangobj.duty();
homobj.duty();
