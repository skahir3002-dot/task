const students = [
  { name: 'Aarav', marks: 78, passed: true, subject: 'Math' },
  { name: 'Diya', marks: 42, passed: false, subject: 'Science' },
  { name: 'Kabir', marks: 88, passed: true, subject: 'Math' },
  { name: 'Meera', marks: 65, passed: true, subject: 'English' },
  { name: 'Rohan', marks: 38, passed: false, subject: 'Science' },
  { name: 'Isha', marks: 92, passed: true, subject: 'Math' },
  { name: 'Vivaan', marks: 75, passed: true, subject: 'English' },
  { name: 'Anaya', marks: 70, passed: true, subject: 'Science' }
];

// Task 1
const passedStudentsFiltered = students.filter(student => student.passed && student.marks >= 70);
const passStudentNames = passedStudentsFiltered.map(student => student.name);

console.log("Passed students names:", passStudentNames);


//Task 2
const totalMarks = passedStudentsFiltered.reduce((total, student) => total + student.marks, 0);

console.log("Total marks of passed students:", totalMarks);


// Task 3
const toppers = {};

students.forEach(student => {
  
    if (!toppers[student.subject] || student.marks > toppers[student.subject].marks) {
        toppers[student.subject] = { 
            name: student.name, 
            subject: student.subject, 
            marks: student.marks 
        };
    }
});

console.log("Toppers by subject:", toppers);