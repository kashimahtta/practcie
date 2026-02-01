// Math.min, Math.max, homemade min/max
const nums = [3,1,4,2,5];
console.log("Math.min:", Math.min(...nums));
console.log("Math.max:", Math.max(...nums));

const minArray = arr => arr.reduce((min,v)=>v<min?v:min,arr[0]);
const maxArray = arr => arr.reduce((max,v)=>v>max?v:max,arr[0]);
console.log("Home made min:", minArray(nums));
console.log("Home made max:", maxArray(nums));
