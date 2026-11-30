function isProperFraction(numerator, denominator) {
    if (numerator < denominator) return true;
    // add your completed function from key-implement here
}

module.exports = isProperFraction;

test should return true for proper fractions, () => {
  expect(isProperFraction(2, 3)).toEqual(true);
});

test should return false for improper fractions, () => {
  expect(isProperFraction(5, 2)).toEqual(false);
});

test should return true for negative proper fractions, () => {
  expect(isProperFraction(-4, 7)).toEqual(true);
});

test should return false for fractions with equal numerator and denominator, () => {
  expect(isProperFraction(3, 3)).toEqual(false);
});     