// from, keys, entries, with
const nums = [1,2,3,4];

console.log("Array.from string:", Array.from("Node"));
console.log("keys:", [...nums.keys()]);
console.log("entries:");
for(let [i,v] of nums.entries()) console.log(i,v);
console.log("with:", nums.with(2,99));
