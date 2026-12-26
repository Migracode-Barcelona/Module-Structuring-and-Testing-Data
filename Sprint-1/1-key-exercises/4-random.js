// const minimum = 1;
// const maximum = 100;

const minimum = 5;
const maximum = 9;

// const num = Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
// const num1 = Math.floor(Math.random());
// const num2 = Math.floor(Math.random() * (maximum - minimum + 1));

// console.log(num2);
// // it will never get the maximum number since it doesn´t have the + minimum for 
// console.log(num1);
// //would always gets zero because of the Math.floor
// console.log(num);

const random = Math.random();
const stretched = random * (maximum - minimum + 1);
const floored = Math.floor(stretched);
const shifted = floored + minimum;

console.log(random, stretched, floored, shifted);



// In this exercise, you will need to work out what num represents?
// Try breaking down the expression and using documentation to explain what it means
// It will help to think about the order in which expressions are evaluated
// Try logging the value of num and running the program several times to build an idea of what the program is doing
// ===========>
// line 1 we created a variable called "minimum" with the value of "1".
// line 2 we created a variable called "maximum" with the value of "100".
// line 4 we created a variable called "num".
// Math.floor() rounds down to the nearest whole number 
// Math.random() give random decimal number from zero but would never reach 1 
// (maximum - minimum + 1) counts possible number examlpe [min 3 max 6  6-3 = 3 +1 = 4 so Math.random()*4]
// the +1 counts the starting number 
// Math.random()* 100 
// Math.floor round down to the nearest whole number 
// then + minimum without this you won´t get 100 you´ll only get 99. 


// const students = ["Ana", "Luis", "Mei", "Omar"];
// const index = Math.random() * students.length;
// console.log(students[index]); 



// function getRandomArbitrary(minimum, maximum) {
//   return Math.floor(Math.random() * (5 - 1));
// }
// console.log(getRandomArbitrary(1,5));