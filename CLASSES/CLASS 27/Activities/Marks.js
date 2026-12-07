let students = [];
for (let i = 1; i < 6; i++) {
  let name = prompt("Enter Your Name: " + i + " ");
  let mark = parseInt(prompt("Enter the your Marks: "));
  students.push({ name: name, mark: mark });
}
console.log(students);
let passed = students.filter((student) => student.mark >= 75);
console.log("Passed students are:", passed);
