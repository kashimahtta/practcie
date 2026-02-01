// indexOf, lastIndexOf, includes, find, findIndex, findLast, findLastIndex
let fruits = ["Banana", "Orange", "Apple", "Mango"];
let numbers = [10, 20, 30, 40, 50];

console.log("indexOf 'Apple':", fruits.indexOf("Apple"));
console.log("lastIndexOf 'Apple':", fruits.lastIndexOf("Apple"));
console.log("includes 'Mango':", fruits.includes("Mango"));

console.log("find >25:", numbers.find(n => n>25));
console.log("findIndex >25:", numbers.findIndex(n => n>25));
console.log("findLast >25:", numbers.findLast(n => n>25));
console.log("findLastIndex >25:", numbers.findLastIndex(n => n>25));
