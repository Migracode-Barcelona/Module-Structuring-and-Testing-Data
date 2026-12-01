/*
function getOrdinalNumber(num) {
 return "1st"; // for 1, 21, 31, etc to return "1st"
}
*/

function getOrdinalNumber(num) {
    let stringNum = String(num);
    let lastChar = stringNum.slice(-1) // .slice(-1), start slice from last character and remove front part of start slice
    if  (stringNum.endsWith("11") || stringNum.endsWith("12") || stringNum.endsWith("13")) { // for exceptional case
        return num + "th"
    }

    if (lastChar === "1") {
        return  num + "st";
    }
    if (lastChar === "2") {
        return num + "nd";
    }
    if (lastChar === "3") {
        return num + "rd";
    }
    return num + "th";
}

module.exports = getOrdinalNumber;


console.log(getOrdinalNumber(21));
console.log(getOrdinalNumber(22));
console.log(getOrdinalNumber(506));
console.log(getOrdinalNumber(500));
