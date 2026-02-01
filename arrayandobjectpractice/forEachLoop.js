// Using forEach to loop through array elements
const fruits = ["Banana", "Orange", "Apple", "Mango"];

// Initialize text variable to store list
let text = "";

// Function to process each element
fruits.forEach(function(value, index) {
  text += `${index + 1}. ${value}\n`;
});

// Print the result in terminal
console.log("Fruits list:\n" + text);

