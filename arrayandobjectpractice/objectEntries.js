// Object
const fruits = { Bananas: 300, Oranges: 200, Apples: 500 };

// Build text using Object.entries()
let text = "";
for (let [fruit, value] of Object.entries(fruits)) {
  text += fruit + ": " + value + "\n"; // use newline for terminal
}

// Display in terminal
console.log(text);
