const movieLength = 8784; // length of movie in seconds
// const movieLength = 10145;
const remainingSeconds = movieLength % 60;
const totalMinutes = (movieLength - remainingSeconds) / 60;

const remainingMinutes = totalMinutes % 60;
const totalHours = (totalMinutes - remainingMinutes) / 60;

const result = `${totalHours}:${remainingMinutes}:${remainingSeconds}`;
console.log(result);

// For the piece of code above, read the code and then answer the following questions

// a) How many variable declarations are there in this program?
// ===> 6 variable declaration
// b) How many function calls are there?
// ===>there´s only one
// c) Using documentation, explain what the expression movieLength % 60 represents
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Arithmetic_Operators
// ===> % is a remainder operator returns the remainder left over when you divide
// d) Interpret line 4, what does the expression assigned to totalMinutes mean?
// ===> it is the total minutes of 8784 seconds. To get the exact minutes we remove the remaining sec before dividing it into 60 sec.
// e) What do you think the variable result represents? Can you think of a better name for this variable?
// ===>it represent the length of the movie. I think movieLength suits here better. I´ll just replace the one above into totalSeconds. 
// f) Try experimenting with different values of movieLength. Will this code work for all values of movieLength? Explain your answer
// ===> yes it would work since the variables depend on each other. If I change the value of the movieLength all the variable 
// after it also change. 
