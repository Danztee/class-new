class Student {
  name = "";
  age = 0;
  course = "";
  score: number[] = [];

  constructor(name: string, age: number, course: string) {
    console.log(`${name} is ${age} years old, studying ${course}`);
    this.name = name;
    this.age = age;
    this.course = course;
  }

  addScore(score: number) {
    this.score.push(score);
  }
}

const student = new Student("David", 9, "Computer Science");
// student.addScore(10);
// student.addScore(9);
// student.addScore(15);

console.log(student);
// const student2 = new Student("Femi", 10, "Anatomy");
