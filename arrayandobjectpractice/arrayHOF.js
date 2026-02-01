// forEach, map, flatMap, filter, reduce, reduceRight, every, some
let fruits = ["Banana","Orange","Apple","Mango"];
let nums = [1,2,3,4];

fruits.forEach(f=>console.log("forEach:", f));
console.log("map:", nums.map(n=>n*n));
console.log("flatMap:", [[1],[2,3]].flatMap(x=>x));
console.log("filter:", nums.filter(n=>n%2===0));
console.log("reduce:", nums.reduce((a,b)=>a+b,0));
console.log("reduceRight:", nums.reduceRight((a,b)=>a+b,0));
console.log("every >0:", nums.every(n=>n>0));
console.log("some >3:", nums.some(n=>n>3));
