// Recognizing arrays in Node.js
const fruits = ["Banana", "Orange", "Apple"];

// Using typeof
let type = typeof fruits;
console.log("Type using typeof:", type); // Will print "object"

// Proper way to check if it's an array
let isArray = Array.isArray(fruits);
console.log("Is fruits an array?", isArray);
