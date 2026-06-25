class Car {
  private model() {
    console.log("this is a model");
  }

  public name() {
    // console.log("this is a name");

    this.model();
  }
}

class Motor extends Car {}

const motor = new Motor();

motor.name();

// const car = new Car();

// car.name();
