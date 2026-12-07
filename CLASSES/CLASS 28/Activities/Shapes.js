class Gemetric {
  constructor(circle, square, Triange) {
    this.circle = circle;
    this.square = square;
    this.Triange = Triange;
  }
}
class Shapes extends Gemetric {
  constructor(circle, square, Triange) {
    super(circle);
    this.square = square;
    this.Triange = Triange;
  }
  Prperty() {
    console.log(
      `The circle is ${this.square} The Square has${this.square} The Triangle has ${this.Triange}`,
    );
  }
}
const shapeobj = new Shapes("Roud", "4 sides", "3 Angles");
shapeobj.Prperty();
