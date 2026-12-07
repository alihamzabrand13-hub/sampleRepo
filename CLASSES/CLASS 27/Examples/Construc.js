function User(name) {
  this.name = name;
  this.welcome = function () {
    console.log(`Greetings! ${this.name}`);
  };
}
let userobj = new User("Hamza");
userobj.welcome();
