let numbers = [10,20,30,40,50];
console.log(numbers);
console.log(numbers[0]);
console.log(numbers[4]);



numbers.push(60);
console.log(numbers);

numbers.shift();
console.log(numbers);

numbers.splice(1, 0, 25);
console.log(numbers);
