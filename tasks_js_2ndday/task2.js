let arr = [10, 50, 40, 30, 20];

let max = arr[0];

for (let i = 1; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
  }
}

console.log("The largest number is:", max);
