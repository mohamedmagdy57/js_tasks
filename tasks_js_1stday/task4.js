let X = 'a';
let code = X.charCodeAt(0); 

if (code >= 48 && code <= 57) {
    console.log("IS DIGIT");
} 
else if (code >= 65 && code <= 90) {
    console.log("ALPHA");
    console.log("IS CAPITAL");
} 
else if (code >= 97 && code <= 122) {
    console.log("ALPHA");
    console.log("IS SMALL");
}
