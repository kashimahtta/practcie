const person = {
  name: "John",
  age: 30,
  city: "New York",
};

//loop
let text = "";
for (let x in person) {
  text += person[x] + " ";
}

console.log(text.trim());
 // trim() removes trailing space
