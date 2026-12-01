const creditCardValidator = require("./credit-card-validator");


test("credit card number has at least 16 characters", () => {
    // Arrange
    const creditCard = "a92332119c011112";
    // Act
    const result = creditCardValidator(creditCard);
    // Assert
    expect(result).toEqual(false);
});

test("should contain at least two different digits", () => {
    const creditCard = "6666666666661666";
    const result = creditCardValidator(creditCard);
    expect(result).toEqual(true);
});

test("should have an even last digit", () => {
    const creditCard = "1111111111111110";
    const result = creditCardValidator(creditCard);
    expect(result).toEqual(false);
})