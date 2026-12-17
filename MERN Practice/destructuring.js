// ================= DESTRUCTURING PRACTICE =================
// For each exercise: write ONE destructuring line under "your line",
// then remove the // from the console.log line and run: node destructuring.js


// ---------- Exercise 1: basic object destructuring ----------
const book = { title: "Atomic Habits", author: "James Clear", pages: 320 };

// Task: pull `title` and `pages` out of book.
// your line 👇

const {title, pages} = book;
console.log(title);
console.log(pages);


// console.log(title, pages);
// should print: Atomic Habits 320


// ---------- Exercise 2: basic array destructuring ----------
const fruits = ["apple", "banana", "mango", "orange"];

// Task: pull the first two fruits into variables called `fruit1` and `fruit2`.
// your line 👇

const [first, second] = fruits;
console.log(first);
console.log(second);

// console.log(fruit1, fruit2);
// should print: apple banana


// ---------- Exercise 3: skipping an array item ----------
const days = ["Monday", "Tuesday", "Wednesday", "Thursday"];

// Task: pull "Monday" into `day1` and "Wednesday" into `day3`.
//       (skip "Tuesday" using a comma)
// your line 👇

const [day1, , day3,] = days;
console.log(day1);
console.log(day3);


// console.log(day1, day3);
// should print: Monday Wednesday


// ---------- Exercise 4: renaming a variable ----------
const phone = { brand: "Samsung", model: "Galaxy S24", price: 800 };

// Task: pull `brand` but name the variable `phoneBrand`,
//       and pull `price` but name the variable `cost`.
// your line 👇

const {brand, price} = phone;
console.log(brand);
console.log(price);

// console.log(phoneBrand, cost);
// should print: Samsung 800


// ---------- Exercise 5: default value ----------
const student = { firstName: "Sara", grade: "A" };

// Task: pull `firstName` and `country`.
//       student has NO country, so give it a default of "Unknown".
// your line 👇

const {firstName, country = "Unknown"} = student;
console.log(firstName);
console.log(country);


// console.log(firstName, country);
// should print: Sara Unknown
