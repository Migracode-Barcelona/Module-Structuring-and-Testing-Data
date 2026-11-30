const validateCreditCard = require("./card-validator");

test("accepts valid credit card numbers", () => {
    expect(validateCreditCard("9999777788880000")).toEqual(true);
    expect(validateCreditCard("6666666666661666")).toEqual(true);
});

test("rejects non-numeric characters", () => {
    expect(validateCreditCard("a92332119c011112")).toEqual(false);
});

test("rejects numbers containing only one distinct digit", () => {
    expect(validateCreditCard("4444444444444444")).toEqual(false);
});

test("rejects numbers whose digits sum to 16 or less", () => {
    expect(validateCreditCard("1111111111111110")).toEqual(false);
});

test("rejects numbers ending in an odd digit", () => {
    expect(validateCreditCard("6666666666666661")).toEqual(false);
});

test("rejects values that are not 16-character strings", () => {
    expect(validateCreditCard("123")).toEqual(false);
    expect(validateCreditCard("123456789012345")).toEqual(false);
});
