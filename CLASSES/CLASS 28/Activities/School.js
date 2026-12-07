class School {
  constructor(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;
  }
}
class student extends School {
  constructor(name, age, course) {
    super(name, age, course);
  }
  Detai() {
    console.log(
      `Student Name: | ${this.name} Age: ${this.age} | Subject: ${this.course}`,
    );
  }
}
class Teacher extends School {
  constructor(name, age, course) {
    super(name, age, course);
  }
  Detai() {
    console.log(
      `Teacher Name: | ${this.name} Age: ${this.age} | Subject: ${this.course}`,
    );
  }
}
const stuobj = new student("Ali Hamza", "17", "Computer");
const teaobj = new Teacher("Sir Ijaaz", "56", "English");
stuobj.Detai();
teaobj.Detai();
