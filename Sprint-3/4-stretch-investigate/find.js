function find(str, char) {
  let index = 0;

  while (index < str.length) {
    if (str[index] === char) { // Returns the index on the first match and stops checking the rest of the string.
      return index; 

    }
    index++;
  }
  return -1;
}

console.log(find("code your future", "u"));  // outcome = 7 , but that only shows for the first match.
console.log(find("code your future", "z"));  // outcome = -1

// The while loop statement allows us to do iteration - the repetition of a certain number of tasks according to some condition
// See the docs https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while

// Use the Python Visualiser to help you play computer with this example and observe how this code is executed
// Pay particular attention to the following:

// a) How the index variable updates during the call to find
// b) What is the if statement used to check
// c) Why is index++ being used?
// d) What is the condition index < str.length used for?


// Answers
// a) Before the while loop, index starts at 0 and goes up by +1 each round.
// b) The if statement checks if the character at str[index] matches char. If it matches, it returns index.
// c) index++ is used to increase index by 1 each round so the loop checks the next character in str.
// d) The condition index < str.length is used to stop the loop after the last character of str and avoids an infinite loop.
