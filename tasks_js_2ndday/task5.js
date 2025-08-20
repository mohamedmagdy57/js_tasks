let students = [
    { name: "Eman", marks: [80, 90, 85] },
    { name: "Ali", marks: [70, 60, 75] },
    { name: "Sara", marks: [95, 88, 92] }
];

for (let student of students) {
    let total = 0;
    for (let mark of student.marks) {
        total += mark;
    }

    let average = total / student.marks.length;

    student.total = total;
    student.average = average;
}

console.log(students);
