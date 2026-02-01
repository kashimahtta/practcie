// nested objects
const myObj = {
  name: "John",
  age: 30,
  myCars: {
    car1: "Ford",
    car2: "BMW",
    car3: "Fiat"
  }
};

// Display full object
console.log(myObj);

// Display nested values (optional)
console.log("Car 1:", myObj.myCars.car1);
console.log("Car 2:", myObj.myCars.car2);
console.log("Car 3:", myObj.myCars.car3);

