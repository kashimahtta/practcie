// push, pop, shift, unshift, delete, concat, copyWithin, slice, splice, toSpliced
let fruits = ["Banana", "Orange", "Apple", "Mango"];
let numbers = [10, 20, 30, 40, 50];

fruits.push("Lemon");
console.log("After push:", fruits);

console.log("Popped:", fruits.pop());
console.log("After pop:", fruits);

fruits.unshift("Strawberry");
console.log("After unshift:", fruits);

console.log("Shifted:", fruits.shift());
console.log("After shift:", fruits);

delete fruits[1];
console.log("After delete:", fruits);

const moreFruits = ["Pineapple", "Grapes"];
console.log("Concat:", fruits.concat(moreFruits));

numbers.copyWithin(0,3);
console.log("CopyWithin:", numbers);

console.log("Slice:", fruits.slice(1,3));
console.log("Splice removed:", fruits.splice(1,1,"Kiwi","Peach"), "Array:", fruits);
console.log("toSpliced:", fruits.toSpliced(1,2,"Mango","Papaya"));
