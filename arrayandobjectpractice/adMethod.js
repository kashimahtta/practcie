// Base object
const person = {
  firstName: "John",
  lastName: "Doe"
};

// Adding a method
person.name = function () {
  return (this.firstName + " " + this.lastName).toUpperCase();
};

// Display in terminal
console.log(person.name());
