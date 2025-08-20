let arr = [10, 80, 60, 15, 10, 3, 6, 10];
let element = 10;

let positions = [];

for (let i = arr.indexOf(element); i !== -1; i = arr.indexOf(element, i + 1)) {
    positions.push(i);
}

document.write(positions); 
