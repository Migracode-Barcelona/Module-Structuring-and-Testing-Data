function validateCreditCard(number) {
  // Number must be 16 digits
  if (number.length !== 16) return false;

  // all of them must be numbers
  if (isNaN(Number(number))) return false;

  // A valid number needs more than one distinct digit.
  if (new Set(number).size === 1) {
    return false;
  }

  // The last digit must be even.
  if (Number(number[number.length - 1]) % 2 !== 0) {
    return false;
  }

  //The sum of all the digits must be greater than 16.
  let sum = 0;
  const digitSum = number.split("").forEach((digit) => {
    sum += Number(digit);
  });
  if (sum > 16) {
    return true;
  } else {
    return false;
  }
}

module.exports = validateCreditCard;
