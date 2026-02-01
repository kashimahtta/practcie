// delete properties
const person = {
  firstName: "John",
  lastName: "Doe",
  age: 50,
  eyeColor: "blue"
};

// Delete a property
delete person["age"];

// Display the updated object in terminal
console.log(person);
