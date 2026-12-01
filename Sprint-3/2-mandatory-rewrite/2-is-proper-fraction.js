function isProperFraction(numerator, denominator) {
    if (Math.abs(numerator) < Math.abs(denominator)) return true; // Math.abs() returns the absolute value of a number. 
    if (Math.abs(numerator) > Math.abs(denominator)) return false;
    if (numerator === denominator) return false;
    // add your completed function from key-implement here
}

module.exports = isProperFraction;