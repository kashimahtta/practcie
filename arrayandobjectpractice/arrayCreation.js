// Create an array
const cars = [];
cars[0] = "Saab";
cars[1] = "Volvo";
cars[2] = "BMW";

// Print the array to the terminal
console.log("Cars array:", cars);

// Print each car individually
cars.forEach((car, index) => {
  console.log(`Car at index ${index}: ${car}`);
});
