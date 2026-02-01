// Spread and Rest
const nums = [1,2,3,4];
const moreNums = [...nums,5,6];
console.log("Spread:", moreNums);

const [first,second,...rest] = nums;
console.log("Rest:", first, second, rest);
