function find(str, char) {
  let index = 0;

  while (index < str.length) {
    if (str[index] === char) {
      return index;
    }
    index++;
  }
  return -1;
}

console.log(find("code your future", "u"));
console.log(find("code your future", "z"));

// The while loop statement allows us to do iteration - the repetition of a certain number of tasks according to some condition
// See the docs https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while

// Use the Python Visualiser to help you play computer with this example and observe how this code is executed
// Pay particular attention to the following:

// a) How the index variable updates during the call to find
// The index variable starts at 0 and increases by 1 on each iteration of the loop.
// This allows checking each character of the string in order.

// b) What is the if statement used to check
// It checks whether the character at the current index of the string matches the target character. If it does, the function returns the current index.
// c) Why is index++ being used?
// Index++ is used to increment the index variable by 1 after each iteration of the loop, allowing the function to check the next character in the string on the next iteration.
// // d) What is the condition index < str.length used for?
// this condition ensures that the loop continues to run as long as the index is less than the length of the string, preventing out-of-bounds access and ensuring all characters are checked.
// when indecx is equal to the length of the string, it means we have checked all characters and the loop will terminate.

