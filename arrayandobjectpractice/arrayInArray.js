// Nested array/object
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};

// Initialize a string to store output
let output = "";

// Loop through cars and their models
for (let i in myObj.cars) {
  output += `Car brand: ${myObj.cars[i].name}\n`;
  for (let j in myObj.cars[i].models) {
    output += `  Model: ${myObj.cars[i].models[j]}\n`;
  }
}

// Print the result in terminal
console.log(output);
