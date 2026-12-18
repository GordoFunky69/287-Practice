const heading = document.getElementById("greeting");

heading.textContent = "Welcome to My JavaScript Website!";
// Practicing JavaScript variables

const university = "Concordia";
let coursesCompleted = 3;
let currentGrade;

console.log(university);
console.log(coursesCompleted);
console.log(currentGrade);

coursesCompleted = 4;
console.log(coursesCompleted);
// Slide 15 - Template Literals

const studentName = "Alex";
const course = "SOEN 287";

console.log(`Hello ${studentName}, welcome to ${course}!`);


// Slide 16 - Operators

let points = 10;

points += 5;
points *= 2;

console.log(`Your final score is ${points}`);

console.log(5 + "3");
console.log(5 - "3");

console.log(1 + 2 + "birds");
console.log("bird" + 1 + 2);
console.log(1 + (2 + "birds"));

console.log('$' + 3 + 4);

// Slides 23-25 - Explicit Conversion

const numberText = "25";

console.log(numberText + 5); //255  
console.log(Number(numberText) + 5); //30

console.log(Number("6 apples")); //NaN
console.log(parseInt("6 apples")); //6
console.log(parseFloat("7.25")); //7.25
// JavaScript (2) - Slide 3

const firstWord = "SOEN";
const secondWord = "SOEN";

console.log(firstWord === secondWord); //True
console.log(firstWord.length); //3
console.log(typeof firstWord);//String


// JavaScript (2) - Slide 5: String Methods

const courseTitle = "SOEN 287 Web";

console.log(courseTitle.charAt(0));
console.log(courseTitle.indexOf("287"));
console.log(courseTitle.slice(5, 8));
console.log(courseTitle.substring(5, 8));
console.log(courseTitle.toUpperCase());
console.log(courseTitle.split(" "));
console.log(courseTitle.replace("Web", "JS"));

console.log(courseTitle);



// JavaScript (2) - Slides 6-7

console.log(Boolean(0));
console.log(Boolean("0"));
console.log(Boolean(""));
console.log(Boolean("false"));
console.log(Boolean(null));
console.log(Boolean([]));

if ("false") {
    console.log("This condition is truthy!");
}

// JavaScript (2) - Slides 8-10

// Slide 8: Date Object
const today = new Date();

console.log(today.getFullYear());
console.log(today.getMonth());
console.log(today.getDate());
console.log(today.getDay());

// Slide 9: Console Output
console.log("JavaScript is running!");

// Slide 10: Dialog Boxes
// Uncomment ONE line at a time to test.

// alert("Welcome to my website!");

// const userName = prompt("What is your name?");
// console.log(userName);

// const answer = confirm("Do you like JavaScript?");
// console.log(answer);




// JavaScript (2) - Slides 11-13

// Slide 11 - Conditions
if (1) {
    console.log("Truthy!");
} else {
    console.log("Falsy!");
}

// Slide 12 - Ternary Operator
const studentAge = 20;
const studentStatus = studentAge >= 18 ? "adult" : "minor";

console.log(studentStatus);

// Slide 13 - Equality
console.log("3" == 3);
console.log("3" === 3);
console.log(0 == "");
console.log(null == undefined);
console.log(null === undefined);

// JavaScript (2) - Slides 14-17

// Slide 14: Primitive strings
const stringA = "123";
const stringB = "123";

console.log(stringA == stringB);
console.log(stringA === stringB);

// Slide 15: Strict inequality
console.log(3 !== "3");

// Slide 16: Two different objects
const objectA = new String("123");
const objectB = new String("123");

console.log(objectA == objectB);
console.log(objectA === objectB);

// Slide 17: Primitive vs object
console.log(stringA == objectA);
console.log(stringA === objectA);


// JavaScript (2) - Slides 18-20

// Slide 18: Logical AND and OR
console.log(4 && 5);
console.log(false && 7);
console.log(0 || "none");

// Slide 19: NOT and Double NOT
console.log(!"Hello");
console.log(!!"Hello");
console.log(!!0);

// Slide 20: Bitwise operators
console.log(5 & 1);
console.log(5 | 1);
console.log(5 ^ 1);
console.log(5 << 1);
console.log(5 >> 1);
console.log(~5);



// JavaScript (2) - Slides 21-23

// Slide 21 - Switch
const selectedFruit = "apple";

switch (selectedFruit) {
    case "banana":
        console.log("Banana selected");
        break;

    case "apple":
        console.log("Apple selected");
        break;

    default:
        console.log("Unknown fruit");
}

// Slide 22 - Fall-through
const selectedColor = "blue";

switch (selectedColor) {
    case "blue":
        console.log("Blue");
    case "red":
        console.log("Red");
    default:
        console.log("Other");
}

// Slide 23 - Loops
const languages = ["HTML", "CSS", "JavaScript"];

for (const language of languages) {
    console.log(language);
}



// JavaScript (2) - Slides 24-26

// Slide 24 - for loop
for (let i = 1; i <= 5; i++) {
    console.log("For:", i);
}

// Slide 25 - while loop
let whileCount = 1;

while (whileCount <= 5) {
    console.log("While:", whileCount);
    whileCount++;
}

// Slide 26 - do...while loop
let doCount = 10;

do {
    console.log("Do:", doCount);
    doCount++;
} while (doCount < 5);


// JavaScript (2) - Slides 27-28

// Slide 27 - for...in
const studentInfo = {
    name: "Alex",
    program: "Software Engineering",
    university: "Concordia"
};

for (const key in studentInfo) {
    console.log(key, ":", studentInfo[key]);
}

// Slide 28 - for...of
const programmingLanguages = ["Java", "JavaScript", "C++"];

for (const language of programmingLanguages) {
    console.log(language);
}


console.log(numbers);

// Slide 6 - Block scope
{
    let insideBlock = "Hello!";
    console.log(insideBlock);
}

// Slide 7 - var and function scope
function scopePractice() {
    var message = "Function";

    if (true) {
        var message = "Block?";
    }

    console.log(message);
}

scopePractice();




// JavaScript (3) - Slides 8-10

function practiceScope3() {

    // Slide 8 - var
    var city1 = "global";

    {
        var city1 = "in scope";
        console.log("var inside:", city1);
    }

    console.log("var outside:", city1);

    // Slide 9 - let
    let city2 = "global";

    {
        let city2 = "in scope";
        console.log("let inside:", city2);
    }

    console.log("let outside:", city2);

    // Slide 10 - Hoisting
    console.log("Hoisting:", score);
    var score = 100;
    console.log("After declaration:", score);
}

practiceScope3();


// JavaScript (3) - Slides 11-13

// Slide 11: Local variable hoisting
function testHoisting() {
    console.log("Before:", course);
    var course = "SOEN 387";
    console.log("After:", course);
}

testHoisting();

// Slide 12: Undeclared variable
function testUndeclared() {
    // Uncomment to test:
    // console.log(missingCourse);
    // missingCourse = "SOEN 287";
}

// Slide 13: Scope chain
function testScopeChain() {
    var course = "SOEN 287";

    function show() {
        console.log("Inside:", course);
    }

    show();
}

testScopeChain();


// JavaScript (3) - Slides 14-17

function practiceFinalScope() {
    "use strict";

    const university = "Concordia";
    let points = 10;

    points += 5;

    console.log(university);
    console.log(points);

    function showMessage() {
        console.log("Studying at " + university);
    }

    showMessage();
}

practiceFinalScope();


// JavaScript (4) - Slides 5-7

// Slide 5 - Default and rest parameters
function welcome(name, course = "SOEN 287") {
    return `${name} studies ${course}`;
}

console.log(welcome("Alex"));

function countStudents(...students) {
    return students.length;
}

console.log(countStudents("Alex", "Mei", "Ali"));

// Slide 6 - Function as a parameter
function sayHi(name) {
    return `Hi, ${name}!`;
}

function runGreeting(fn, name) {
    console.log(fn(name));
}

runGreeting(sayHi, "Alex");

// Slide 7 - Closure
function makeMultiplier(n) {
    return function(x) {
        return x * n;
    };
}

const timesFour = makeMultiplier(4);
console.log(timesFour(5));


// JavaScript (4) - Slides 8-10

// Slide 8 - Anonymous function
const multiply = function(a, b) {
    return a * b;
};

console.log("Multiply:", multiply(3, 4));

// Slide 9 - Arrow function with no parameters
const sayWelcome = () => {
    return "Welcome to SOEN 287!";
};

console.log(sayWelcome());

// Slide 10 - Arrow function with one parameter
const triple = number => {
    return number * 3;
};

console.log("Triple:", triple(5));


//JavaScript(5) - Slides 8-10
//Clasees, Inhertitance, Getters and Setters 
class BankAccount{
constructor(balance){
this._balance=balance;
}
get balance(){
return balance;
}
set balance(amount){
if(amount>=0){
    this._balance=amount;
}else{
    console.log("Invalid balance!");
}
} 
}
const account new BankAccount (500);
console.log(aacount.balance);
account.balance=800;
console.log(account.balance);
account.balance=-200;
console.log(account.balance);




// JavaScript (5) - Slides 11-13

// Slide 11 - Static methods and private fields

class Calculator {
    static multiply(a, b) {
        return a * b;
    }
}

console.log(Calculator.multiply(5, 4));

class Wallet {
    #money = 0;

    deposit(amount) {
        this.#money += amount;
    }

    getMoney() {
        return this.#money;
    }
}

const myWallet = new Wallet();

myWallet.deposit(200);
myWallet.deposit(50);

console.log(myWallet.getMoney());

// Slide 12 - Wrapper objects

const primitiveText = "SOEN";
const wrappedText = new String("SOEN");

console.log(typeof primitiveText);
console.log(typeof wrappedText);
console.log(primitiveText == wrappedText);
console.log(primitiveText === wrappedText);

// Slide 13 - Number object

console.log(NaN === NaN);
console.log(Number.isNaN(NaN));
console.log(isNaN("Concordia"));
console.log(Number.isNaN("Concordia"));

console.log((5.6789).toFixed(2));
console.log(typeof (5.6789).toFixed(2));


// JavaScript (5) - Slides 17-19
// Student Grade Analyzer

const examGrades = [75, 42, 95, 60, 88];
examGrades.push(100);
examGrades.unshift(55);
examGrades.pop();
console.log(examGrades);

const bonusGrades = examGrades.map(x=>x+5);//we use map so we can transform an element
const passingGrades=bonusGrades.filter(x => x>=50) // Using filter() array called passingGrades containing only the grades greater than or equal to 50 from bonusGrades.
console.log(passingGrades);
const totalGrades=passingGrades.reduce((acc, x) => acc+x,0); // Using reduce()
console.log(totalGrades);
const averageGrade = (totalGrades / passingGrades.length).toFixed(2);
console.log(averaGrade);
passingGrades.sort((a,b)=>b-a);//sorting from higher to lower
console.log(passingGrades);
const topThree = passingGrades.slice(0,3);
console.log(topThree);


// JavaScript (6) - Registration Validator

// Part A - Email validation
const userEmail = "student@concordia.ca";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

console.log(emailPattern.test(userEmail));


// Part B - Phone number validation
const userPhone = "514-848-2424";
const phonePattern = /^\d{3}-\d{3}-\d{4}$/;

console.log(phonePattern.test(userPhone));


// Part C - Password validation
// At least 8 characters, using letters, numbers and underscores
const userPassword = "Diego123";
const passwordPattern = /^\w{8,}$/;

console.log(passwordPattern.test(userPassword));


// Part D - Clean user input
const dirtyPhone = "514 848 2424";
const cleanPhone = dirtyPhone.replace(/\s/g, "");

console.log(cleanPhone);


// Part E - Separate user interests
const userInterests = "Soccer, Programming, Gym, Gaming";
const interests = userInterests.split(/,\s*/);

console.log(interests);


// Part F - Extract phone number components
const phoneResult = /(\d{3})-(\d{3})-(\d{4})/.exec(userPhone);

if (phoneResult !== null) {
    console.log("Full number: " + phoneResult[0]);
    console.log("Area code: " + phoneResult[1]);
    console.log("Prefix: " + phoneResult[2]);
    console.log("Line number: " + phoneResult[3]);
}


// Part G - Combine everything
function validateRegistration(email, phone, password) {

    if (!emailPattern.test(email)) {
        return "Invalid email";
    }

    if (!phonePattern.test(phone)) {
        return "Invalid phone number";
    }

    if (!passwordPattern.test(password)) {
        return "Invalid password";
    }

    return "Registration input is valid!";
}

console.log(validateRegistration(userEmail, userPhone, userPassword));

console.log(validateRegistration("invalidEmail", userPhone, userPassword));

// These are basic client-side format checks.
// The server must independently validate all inputs.



//methods for the course list checkboxes that are on the website
function displayCourses(){
const selected = document.querySelectorAll(`input[name="courses"]:checked`);//select all the ones that are cheked
    //Dynamically display selected courses
const list= document.getElementById("selectedCourses");
list.textContent="";
    
    selected.forEach(el=>{//forEach() to print the values of the checked boxes
        console.log(el.value);
        const item = document.createElement("li");
        item.textContent=el.value;
        list.appendChild(item);
    });

const count = document.getElementById("courseCount");
//"selected" is the NodeList containing all our checked checkboxes.
    count.textContent = `Courses selected: ${selected.length}`; //${...}Inserts a JavaScript expression into a string   
}

//Add custom courses dynamically
function addCourse(){
const input = document.getElementById("customCourse");
const courseName= input.value.trim() //here we get the users input
//validate the input
if(courseName===""){
    alert("Please enter a course code!");
    return;}

    //Create a new checkbox
    const checkbox = document.createElement("input");
    checkbox.type="checkbox";
    checkbox.name="courses";
    checkbox.value=courseName;

    //create a label
    const label = document.createElement("label");
    label.appenChild(checkbox);
    label.append(" " + courseName);

    //Insert the label into the website
    const container = document.getElementById("extraCourses");
     container.appendChild(label);
     container.appendChild(document.createElement("br"));
     // Clear the input field
    input.value = "";
}

//toggle dark mode!
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}


function resetDashboard() {

    // Uncheck all courses
    const courses = document.querySelectorAll('input[name="courses"]');

    courses.forEach(el => {
        el.checked = false;
    });

    // Remove custom courses
    document.getElementById("extraCourses").textContent = "";

    // Clear the input field
    document.getElementById("customCourse").value = "";

    // Restore light mode
    document.body.classList.remove("dark");

    // Update the selected courses and counter
    displayCourses();
}



//5.3 validation
document.addEventListener("DOMContentLoaded", function() {

    const form = document.getElementById("registrationForm");
    const username = document.getElementById("regUsername");
    const password = document.getElementById("regPassword");
    const confirm = document.getElementById("regConfirm");

    const passwordFeedback =
        document.getElementById("passwordFeedback");

    const confirmFeedback =
        document.getElementById("confirmFeedback");

    const message =
        document.getElementById("registrationMessage");


    // Check if passwords match

    function checkPasswords() {

        if (confirm.value === "") {

            confirmFeedback.textContent = "";

        } else if (password.value !== confirm.value) {

            confirmFeedback.textContent = "Passwords do not match!";
            confirmFeedback.style.color = "red";

        } else {

            confirmFeedback.textContent = "Passwords match!";
            confirmFeedback.style.color = "green";

        }

    }


    // Live password validation

    password.addEventListener("input", function() {

        message.textContent = "";

        if (password.value.length < 8) {

            passwordFeedback.textContent =
                "Password must contain at least 8 characters.";

            passwordFeedback.style.color = "red";

        } else {

            passwordFeedback.textContent = "Valid password!";
            passwordFeedback.style.color = "green";

        }

        checkPasswords();

    });


    // Live confirmation validation

    confirm.addEventListener("input", function() {

        message.textContent = "";
        checkPasswords();

    });


    // Validate form submission

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!form.reportValidity()) {
            return;
        }

        if (password.value !== confirm.value) {

            message.textContent = "Registration failed!";
            message.style.color = "red";

            confirmFeedback.textContent = "Passwords do not match!";
            confirmFeedback.style.color = "red";

            confirm.focus();

            return;

        }

        const registeredUsername = username.value;

        form.reset();

        message.textContent =
            `Validation successful! Welcome, ${registeredUsername}!`;

        message.style.color = "green";

    });


    // Clear feedback when resetting the form

    form.addEventListener("reset", function() {

        passwordFeedback.textContent = "";
        confirmFeedback.textContent = "";
        message.textContent = "";

    });

});






    

