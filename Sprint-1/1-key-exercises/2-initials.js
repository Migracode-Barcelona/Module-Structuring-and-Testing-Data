let firstName = "Creola";
let middleName = "Katherine";
let lastName = "Johnson";

// Declare a variable called initials that stores the first character of each string.
// This should produce the string "CKJ", but you must not write the characters C, K, or J in the code of your solution.

// let initials = `${firstName.charAt(0)}${middleName.charAt(0)}${lastName.charAt(0)}`;
// using the .charat(0) we only get the value of the first index in the string. 

let initials = `${firstName.charAt()}${middleName.charAt()}${lastName.charAt()}`;
// if no index provided it uses zero as defualt 
// we use ${} to reference a variable inside the tempate literal

// https://www.google.com/search?q=get+first+character+of+string+mdn

console.log(initials);