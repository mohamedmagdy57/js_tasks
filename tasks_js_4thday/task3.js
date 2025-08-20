function isExcellentOrGoodStudent(student) {
   return student.grade === "A" || student.grade === "B"
}

let students = [
    { name: "Ahmed", age: 20, grade: "A" },
    { name: "Mohamed", age: 21, grade: "B" },
    { name: "Sally", age: 19, grade: "B" },
    { name: "Nadine", age: 22, grade: "C" }
];

let topStudents = students.filter(isExcellentOrGoodStudent);


console.log(topStudents);
