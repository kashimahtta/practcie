// Looping through array elements in Node.js
const fruits = ["Banana", "Orange", "Apple", "Mango"];
let fLen = fruits.length;

// Loop through the array and print each element
console.log("Fruits list:");
for (let i = 0; i < fLen; i++) {
  console.log(`${i + 1}. ${fruits[i]}`);
}
