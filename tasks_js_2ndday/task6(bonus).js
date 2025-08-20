/*
let arr = [10, 20, 30, 20, 10, 40];

let noduplicate = [...new Set(arr)];

console.log(noduplicate); 

*/

let result = noduplicate2([10, 20, 30, 20, 10, 40]);
console.log(result); 

function noduplicate2(arr) {
  let uniqueArr = [];
  for (let i = 0; i < arr.length; i++) {
    if (!uniqueArr.includes(arr[i])) {
      uniqueArr.push(arr[i]);
    }
  }
  return uniqueArr;
}







