/******************************************************************************
OPPGAVE 1

(ta część robiona w index.html)
******************************************************************************/


/******************************************************************************
OPPGAVE 2
******************************************************************************/

// String
const userNameText = "Jan";

// Number
let userAgeNumber = 25;

// Boolean
let isStudent = true;

// Array
const hobbies = ["gaming", "coding", "football"];


/******************************************************************************
OPPGAVE 3
******************************************************************************/

let a = 10;
let b = 5;

// Matematiske operatorer
console.log(a + b); // 15
console.log(a - b); // 5
console.log(a * b); // 50
console.log(a / b); // 2

// Forkortede operatorer
a++; // 11
console.log(a);

b--; // 4
console.log(b);

a += 5; // 16
console.log(a);

b -= 2; // 2
console.log(b);


/******************************************************************************
OPPGAVE 4
******************************************************************************/

let userName = "Jan";
let userAge = 18;
let userIsLoggedIn = false;
let userIsBlocked = false;
let goToPage = "";

if (userName !== "" && userAge >= 18 && userIsBlocked === false) {
    userIsLoggedIn = true;
    goToPage = "/home";
    console.log("Velkommen, " + userName + "!");
} else {
    console.log("Feil: Du har ikke tilgang.");
}


/******************************************************************************
OPPGAVE 5
******************************************************************************/

const userMale = false;

const userTitle = userMale ? "Mr." : "Mrs.";

console.log(userTitle);