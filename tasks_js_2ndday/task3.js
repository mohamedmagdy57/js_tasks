let arr1 = [10, 20, 30, 40, 50];

let sum = 0;

for (let i = 0; i < arr1.length; i++) {
  sum += arr1[i];
}

console.log("Sum of numbers:", sum);




let arr = [10, 15, 20, 25, 30];
let evenNumbers = [];

for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 == 0) {
        evenNumbers.push(arr[i]);
    }
}

console.log(evenNumbers);
