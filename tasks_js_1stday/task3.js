let A = 6;
let B = 4;

if(A%B == 0 || B%A == 0){
    console.log("Multiples");
}
else{
    console.log("No Multiples");
    
}
 
//by using the ternary operator

let result = (A%B == 0 || B%A == 0) ? "Multiples" : "No Multiples";
console.log(result);
