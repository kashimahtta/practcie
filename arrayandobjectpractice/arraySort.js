// sort, reverse, toSorted, toReversed, object sort, numeric sort, random sort
const unsorted = [40,100,1,5,25,10];
console.log("Sort ascending:", [...unsorted].sort((a,b)=>a-b));
console.log("Reverse:", [...unsorted].reverse());
console.log("toSorted:", unsorted.toSorted((a,b)=>a-b));
console.log("toReversed:", unsorted.toReversed());

const cars = [{name:"BMW",year:2010},{name:"Ford",year:2015},{name:"Audi",year:2012}];
cars.sort((a,b)=>a.year-b.year);
console.log("Object sort by year:", cars);

const nums = [3,1,4,2,5];
console.log("Numeric ascending:", [...nums].sort((a,b)=>a-b));
console.log("Numeric descending:", [...nums].sort((a,b)=>b-a));
console.log("Random sort:", [...nums].sort(()=>Math.random()-0.5));
