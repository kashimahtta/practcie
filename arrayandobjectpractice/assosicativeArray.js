// Using an object instead of an associative array
const person = {
  firstName: "John",
  lastName: "Doe",
  age: 46
};

// Print the object
console.log("Person object:", person);

// Access individual properties
console.log("First Name:", person.firstName);
console.log("Last Name:", person.lastName);
console.log("Age:", person.age);

// Get number of properties
console.log("Number of properties in person object:", Object.keys(person).length);
