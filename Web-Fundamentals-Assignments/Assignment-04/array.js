
function greet() {
    console.log("Hello Students");
}
greet();
function welcome() {
    console.log("Welcome to JavaScript");
}

welcome();
welcome();
welcome();

function greetStudent(Piyush) {
    console.log("Welcome, " + Piyush + "!");
}

greetStudent("Piyush");


function greetStudent(Shreya) {
    console.log("Welcome " + Shreya);
}


greetStudent("ricky sir");
greetStudent("Navyansh");

function studentDetails(Navyansh,age) {
    console.log("Name: " + Navyansh + ", Age: " + 18);
}

studentDetails("Navyansh", 18);

function getNumber() {
    return 100;
}

let num = getNumber();
console.log(num);


function addNumbers(a, b) {
    return a + b;
}

let result = addNumbers(10, 20);
console.log(result);


function multiplyNumbers(a, b) {
    return a * b;
}
console.log(multiplyNumbers(5, 4));

function getStudentName(name) {
    return name;
}
let name = getStudentName("Piyush");
console.log(name);


function showMessage() {
    console.log("Hello JavaScript");
}

function getMessage() {
    return "Hello JavaScript";
}
let result1 = showMessage();
let result2 = getMessage();

console.log(result1); 
console.log(result2); 


function checkAge(age) {
    if (age >= 18) {
        return "Eligible to Vote";
    } else {
        return "Not Eligible to Vote";
    }
}


console.log(checkAge(20));
console.log(checkAge(15));




const greet1 = () => {
    console.log("Hello Students");
};

greet1();

const subtract = (a, b) => {
    return a - b;
};
console.log(subtract(10, 4));


