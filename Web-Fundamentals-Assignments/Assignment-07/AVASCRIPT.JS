const numbers = [2, 4, 6, 8, 10];
const squared = numbers.map(num => num ** 2);
console.log(squared);
const names = ["rahul", "amit", "priya", "neha"];
const uppercaseNames = names.map(name => name.toUpperCase());
console.log(uppercaseNames);
const prices = [100, 200, 300, 400];
const increasedPrices = prices.map(price => price * 1.10);
console.log(increasedPrices);
const number5 = [12, 25, 8, 40, 15, 60];
const greaterThan20 = numbers.filter(num => num > 20);
console.log(greaterThan20);
let students = [
  { name: "Rahul", marks: 85 },
  { name: "Amit", marks: 35 },
  { name: "Priya", marks: 90 },
  { name: "Neha", marks: 45 }
];
const passedStudents = students.filter(student => student.marks > 50);
console.log(passedStudents); 
let products = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 15000 },
  { name: "Headphones", price: 2000 },
  { name: "Tablet", price: 25000 }
];
const cheapProducts = products.filter(product => product.price < 20000);
console.log(cheapProducts); 
const numbers3 = [10, 20, 30, 40, 50];
const totalSum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(totalSum); // Output: 150
const prices2 = [100, 200, 300, 400];
const totalAmount = prices.reduce((acc, curr) => acc + curr, 0);
console.log(totalAmount); 
const numbers2 = [10, 25, 30, 45, 50, 60];
const count = numbers.reduce((acc, curr) => (curr > 30 ? acc + 1 : acc), 0);
console.log(count); 
const numbers1 = [2, 5, 8, 10, 15, 20];
const result = numbers
  .filter(num => num > 5)
  .map(num => num * 2)
  .reduce((acc, curr) => acc + curr, 0);
console.log(result); 
let students1 = [
  { name: "Rahul", marks: 80 },
  { name: "Amit", marks: 35 },
  { name: "Priya", marks: 90 },
  { name: "Neha", marks: 60 }
];
const passedStudents1 = students.filter(student => student.marks >= 60);
const studentNames = passedStudents.map(student => student.name);
console.log(studentNames); 
const totalMarks = passedStudents.reduce((acc, student) => acc + student.marks, 0);
console.log(totalMarks); 
let cart = [
  { name: "Laptop", price: 50000, quantity: 1 },
  { name: "Mouse", price: 500, quantity: 2 },
  { name: "Keyboard", price: 1500, quantity: 1 }
];
const totalBill = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
console.log(totalBill); 