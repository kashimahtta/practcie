// Nested array/object in Node.js
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] }
  ]
};

// Print the main object
console.log("Person Object:", myObj);

// Access nested arrays
myObj.cars.forEach((car) => {
  console.log(`Car brand: ${car.name}`);
  console.log("Models:");
  car.models.forEach((model) => {
    console.log(`  - ${model}`);
  });
});
