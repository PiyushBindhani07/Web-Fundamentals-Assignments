
// STUDENT DATA

// Given Dataset
const students = [
  { id: 1, name: "Rahul", age: 20, marks: 85, course: "JavaScript" },
  { id: 2, name: "Priya", age: 21, marks: 72, course: "Python" },
  { id: 3, name: "Amit", age: 19, marks: 91, course: "Java" },
  { id: 4, name: "Sneha", age: 22, marks: 65, course: "JavaScript" },
  { id: 5, name: "Rohan", age: 20, marks: 45, course: "Python" }
];

// PART A - Basic Array Operations

// 1. Display all student details
console.log("1. All Students:", students);

// 2. Display the total number of students
console.log("2. Total Students:", students.length);

// 3. Add a new student at the end of the array
students.push({ id: 6, name: "Vikas", age: 23, marks: 88, course: "Python" });
console.log("3. After adding at end:", students);

// 4. Add a new student at the beginning of the array
students.unshift({ id: 0, name: "Ananya", age: 20, marks: 78, course: "C++" });
console.log("4. After adding at start:", students);

// 5. Remove the first student from the array
const removedFirst = students.shift();
console.log("5. Removed First Student:", removedFirst);

// 6. Remove the last student from the array
const removedLast = students.pop();
console.log("6. Removed Last Student:", removedLast);

// 7. Find the index of a student using the student's name
const index = students.findIndex(s => s.name === "Amit");
console.log("7. Index of Amit:", index);

// 8. Check whether a student named "Amit" exists in the array
const exists = students.some(s => s.name === "Amit");
console.log("8. Does Amit exist?:", exists);


// PART B - Using map()

// 9. Create a new array containing only student names
const namesOnly = students.map(s => s.name);
console.log("9. Names Only:", namesOnly);

// 10. Create a new array by adding 5 bonus marks to every student
const bonusMarks = students.map(s => ({
  ...s,
  marks: s.marks + 5
}));
console.log("10. Students with Bonus Marks:", bonusMarks);

// 11. Convert all student names into uppercase
const uppercaseNames = students.map(s => s.name.toUpperCase());
console.log("11. Uppercase Names:", uppercaseNames);


// PART C - Using filter()

// 12. Display students who scored above 80 marks
const above80 = students.filter(s => s.marks > 80);
console.log("12. Marks > 80:", above80);

// 13. Display students who failed (marks below 50)
const failed = students.filter(s => s.marks < 50);
console.log("13. Failed Students (< 50):", failed);

// 14. Display students enrolled in the JavaScript course
const jsStudents = students.filter(s => s.course === "JavaScript");
console.log("14. JavaScript Students:", jsStudents);


// PART D - Using find()

// 15. Find the first student whose marks are greater than 90
const markAbove90 = students.find(s => s.marks > 90);
console.log("15. First student with marks > 90:", markAbove90);

// 16. Find the student whose ID is 3
const studentId3 = students.find(s => s.id === 3);
console.log("16. Student with ID 3:", studentId3);


// PART E - Using reduce()

// 17. Calculate the total marks of all students
const totalMarks = students.reduce((sum, s) => sum + s.marks, 0);
console.log("17. Total Marks:", totalMarks);

// 18. Calculate the average marks of all students
const averageMarks = totalMarks / students.length;
console.log("18. Average Marks:", averageMarks);

// 19. Find the highest marks scored
const highestMarks = students.reduce(
  (max, s) => (s.marks > max ? s.marks : max),
  students[0].marks
);
console.log("19. Highest Marks:", highestMarks);

// 20. Find the lowest marks scored
const lowestMarks = students.reduce(
  (min, s) => (s.marks < min ? s.marks : min),
  students[0].marks
);
console.log("20. Lowest Marks:", lowestMarks);


// PART F - Using some() and every()

// 21. Check whether at least one student scored above 90
const hasScoredAbove90 = students.some(s => s.marks > 90);
console.log("21. At least one student scored > 90:", hasScoredAbove90);

// 22. Check whether all students passed
const allPassed = students.every(s => s.marks >= 35);
console.log("22. Did all students pass (>= 35)?:", allPassed);


// PART G - Using sort()

// 23. Sort students by marks in ascending order
const sortedAscending = [...students].sort((a, b) => a.marks - b.marks);
console.log("23. Sorted by marks (Ascending):", sortedAscending);

// 24. Sort students by marks in descending order
const sortedDescending = [...students].sort((a, b) => b.marks - a.marks);
console.log("24. Sorted by marks (Descending):", sortedDescending);

// 25. Sort students alphabetically by name
const sortedByName = [...students].sort((a, b) => a.name.localeCompare(b.name));
console.log("25. Sorted alphabetically by name:", sortedByName);


// PART H - Using slice() and splice()

// 26. Display the first three students using slice()
const firstThree = students.slice(0, 3);
console.log("26. First three students:", firstThree);

// 27. Remove one student from the middle of the array using splice()
const middleIndex = Math.floor(students.length / 2);
const spliceArray1 = [...students];
const removedMiddle = spliceArray1.splice(middleIndex, 1);
console.log("27. Removed middle student:", removedMiddle);

// 28. Insert a new student at the second position using splice()
const spliceArray2 = [...students];
spliceArray2.splice(1, 0, {
  id: 6,
  name: "Karan",
  age: 21,
  marks: 80,
  course: "C++"
});
console.log("28. Array after inserting student at index 1:", spliceArray2);


// PART I - Challenge Tasks

// 29. Find the topper of the class
const topper = students.reduce(
  (max, s) => (s.marks > max.marks ? s : max),
  students[0]
);
console.log("29. Topper of the class:", topper);

// 30. Calculate the average age of students
const totalAge = students.reduce((sum, s) => sum + s.age, 0);
const averageAge = totalAge / students.length;
console.log("30. Average age of students:", averageAge);

// 31. Count the number of students enrolled in each course
const courseCount = students.reduce((acc, s) => {
  acc[s.course] = (acc[s.course] || 0) + 1;
  return acc;
}, {});
console.log("31. Student count by course:", courseCount);

// 32. Display only the names of students who scored more than the average marks
const classTotalMarks = students.reduce((sum, s) => sum + s.marks, 0);
const classAvgMarks = classTotalMarks / students.length;

const namesAboveAvg = students
  .filter(s => s.marks > classAvgMarks)
  .map(s => s.name);

console.log("32. Names of students scoring above average marks:", namesAboveAvg);

// 33. Create a new array containing only the names and courses of students
const namesAndCourses = students.map(s => ({
  name: s.name,
  course: s.course
}));
console.log("33. Names and Courses:", namesAndCourses);

// 34. Reverse the student array
const reversedStudents = [...students].reverse();
console.log("34. Reversed student array:", reversedStudents);

// 35. Join all student names into a single string separated by commas
const joinedNames = students.map(s => s.name).join(", ");
console.log("35. Joined student names:", joinedNames);

// 36. Remove duplicate course names and display only unique courses
const uniqueCourses = [...new Set(students.map(s => s.course))];
console.log("36. Unique courses:", uniqueCourses);

// 37. Display students whose names start with the letter "R"
const namesWithR = students.filter(s => s.name.startsWith("R"));
console.log("37. Students with names starting with R:", namesWithR);

// 38. Generate a student report
const reportTotalStudents = students.length;
const reportPassedStudents = students.filter(s => s.marks >= 35).length;
const reportFailedStudents = students.filter(s => s.marks < 35).length;
const reportHighestMarks = Math.max(...students.map(s => s.marks));
const reportLowestMarks = Math.min(...students.map(s => s.marks));
const reportAverageMarks = classTotalMarks / reportTotalStudents;
const reportTopperName = topper.name;

const studentReport = {
  totalStudents: reportTotalStudents,
  passedStudents: reportPassedStudents,
  failedStudents: reportFailedStudents,
  highestMarks: reportHighestMarks,
  lowestMarks: reportLowestMarks,
  averageMarks: reportAverageMarks,
  topperName: reportTopperName
};

console.log("38. Student Report:", studentReport);
