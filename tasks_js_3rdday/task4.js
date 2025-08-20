let phone = "+20 1012345678";

let regex = /^\+20 1[01235][0-9]{8}$/;

console.log(regex.test(phone))
