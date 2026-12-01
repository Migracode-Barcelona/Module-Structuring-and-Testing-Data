/*
Here are the rules for a valid number:
- Number must be 16 digits, all of them must be numbers.
- You must have at least two different digits represented (all of the digits cannot be the same).
- The final digit must be even.
- The sum of all the digits must be greater than 16.
*/

function creditCardValidator (cardNum) {

    if (typeof cardNum !== "string" || cardNum.length !== 16 || Number(cardNum.at(-1)) % 2 !== 0) { 
        //.at(-1) get character at last index
        return false;
    }
    
    let cardNumArray = cardNum.split(""); // .split chanage string to array, [" ", " ", etc]
    // .every() and .some() only work for array.
    // The logic of .every() is to find your given rule and returning true if every items match.
    let allDigits = cardNumArray.every((c) => c >= "0" && c <= "9"); 
    // The logic of .some() is to find your given rule and returning true if 1 or more items match, and false only when 0 items match.
    let twoDigits = cardNumArray.some((c) => c !== cardNumArray.at(0));

    let sum = 0;
    for (let i=0; i < cardNum.length; i++) {
        sum += Number(cardNum[i]);
    }
    let sumResult = sum > 16;
        
    return sumResult && allDigits && twoDigits;
    }

module.exports = creditCardValidator;

console.log(creditCardValidator("9999777788880000"));


// cardNum[i] and cardNum.at(i) , cardNum[1] and cardNum.at(1) are same logic.
// but for negative, cardNum[-1] give undefined, use cardNum.at(-1) looks for last index.