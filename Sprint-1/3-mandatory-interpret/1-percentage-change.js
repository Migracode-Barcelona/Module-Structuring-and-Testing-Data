let carPrice = "10,000";
let priceAfterOneYear = "8,543";

carPrice = Number(carPrice.replaceAll(",", ""));

priceAfterOneYear = Number(priceAfterOneYear.replaceAll(",", ""));

const priceDifference = carPrice - priceAfterOneYear;
const percentageChange = (priceDifference / carPrice) * 100;

console.log(`The percentage change is ${percentageChange}`);

// Read the code and then answer the questions below

// a) How many function calls are there in this file? Write down all the lines where a function call is made
// ===>carPrice = Number(carPrice.replaceAll(",", "")); priceAfterOneYear = Number(priceAfterOneYear.replaceAll(",", ""));

// b) Run the code and identify the line where the error is coming from - why is this error occurring? How can you fix this problem?
// ===> SyntaxError: missing ) after argument list. There is a missing comma in this line 6 inside the replaceAll function call. Added the comma and the code worked.
// c) Identify all the lines that are variable reassignment statements
// ===> line 4 and 6 
// d) Identify all the lines that are variable declarations
// ===> line 1,2,8 and 9
// e) Describe what the expression Number(carPrice.replaceAll(",","")) is doing - what is the purpose of this expression?
// The replaceAll() removes the comma and the number() convert the string into number. Since we will use the value into mathemical operatiopn
// we need to remove the comma in 10,000 and convert it into number. 
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replaceAll
