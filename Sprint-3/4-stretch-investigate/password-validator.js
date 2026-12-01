/* function passwordValidator(password) {
    return password.length < 5 ? false : true
} */

function passwordValidator(password, oldPassword = []) {
    if (password.length < 5 || oldPassword.includes(password)) {
        return false;
    }
       
    let hasUpper = false;
    let hasLower = false;
    let hasNum = false;
    let hassymbol = false;

    let index = 0;
    while (index < password.length) {
        
        if (password[index] >= "A" &&  password[index] <= "Z" ) {
            hasUpper = true;
        }
        if (password[index] >= "a" && password[index] <= "z") {
            hasLower = true;
        }
        if (password[index] >= "0" && password[index] <= "9") {
            hasNum = true;
        }
        let symbols = ["!", "#", "$", "%", ".", "*", "&"];
        if (symbols.includes(password[index])) {
            hassymbol = true;
        } index ++;
    }
    return hasUpper && hasLower && hasNum && hassymbol;
}

module.exports = passwordValidator;

console.log(passwordValidator("A123b&", [])); 
console.log(passwordValidator(143, ["A123b&"])); 
console.log(passwordValidator("abc123", [])); 
console.log(passwordValidator("12345Cd&", ["12345Cd&"]));


/*
function passwordCheck (input, oldInput = []) {
    if (typeof input !== "string" || input.length < 5 || oldInput.includes(input)) {
        return false;
    }
    // Use "regex .test() function"
    let criteria1 = /[A-Z]/.test(input);  // /[]/ mean not a string or an array, it is a single regular expression pattern.
    let criteria2 = /[a-z]/.test(input); 
    let criteria3 = /[0-9]/.test(input);
    let criteria4 = /[!#$%.*&]/.test(input);

    return criteria1 && criteria2 && criteria3 && criteria4;
}
console.log(passwordCheck("A123b&", [])); 
console.log(passwordCheck(143, ["A123b&"])); 
console.log(passwordCheck("abc123", [])); 
console.log(passwordCheck("12345Cd&", ["12345Cd&"])); 

function validation(data, oldData[]) {
    if (typeof data !== "string" || data.length < 5 || oldData.includes(data)) {
        return false;
    }
    // .some() is a built-in JavaScript array method that tests whether at least one item in an array passes a condition you provide,
    // returning true or false.
    // .split("") makes split every character of string and make array.
    // if input = "pen", input.split("") = ["p", "e", "n"];
    // both .test() and .some() are built-in boolean methods 
    // that always answer a yes-or-no question by returning either true (yes) or false (no).

    let specialChar = ["!", "#", "$", "%", "&", ".", "*"];
    
    let upperCheck = input.split("").some((c) => c >= "A" && c <= "Z"); //
    let lowerCheck = input.split("").some((c) => c >= "a" && c <= "z");
    let numCheck = input.split("").some((c) => c >= 0 && c <= 9);
    let specialCharCheck = input.split("").some((c) => specialChar.includes(c));

    return upperCheck && lowerCheck && numCheck && specialCharCheck;
}
*/