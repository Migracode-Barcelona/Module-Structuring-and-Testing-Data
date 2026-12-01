/*function countChar(stringOfCharacters, findCharacter) {
    return 5 // if findCharacters includes in stringofCharacters 5 times, 
} */

function countChar(stringOfCharacters, findCharacters) {
    let count = 0;
    for (i = 0; i < stringOfCharacters.length; i++) { // for loop has 3 parts, * start; condition; stop *
        if (stringOfCharacters[i] === findCharacters) { // check index of stringOfCharacters same as findCharacters string
            count += 1;
        }
    }
    return count;
}

module.exports = countChar; 

/*
function countChar(stringOfCharacters, findCharacters) {
    let count = 0;
    for (i = 0; i < stringOfCharacters.length; i++) {
        if (findCharacters.match(stringOfCharacters[i])) { // .match is built-in function, works only for string.
            count += 1;
        }
    }
    return count;
}
console.log(countChar("apple", "p")); //.match works only for string.
console.log(countChar([0,1,2,3], 1)); //.match not work for number.


function countChar(stringOfCharacters, findCharacters) {
    let count = 0;
    for (i = 0; i < stringOfCharacters.length; i++) {
        if (findCharacters.includes(stringOfCharacters[i])) { // .includes is built-in function, work for string and array.
            count += 1;
        }
    }
    return count;
}
console.log(countChar("apple", "p")); //.includes works for string.
console.log(countChar([0,1,2,3], [1])); //.includes works for array

*/