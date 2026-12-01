/*
Write a program that should check if a password is valid
and returns a boolean

To be valid, a password must:
- Have at least 5 characters. // string length check
- Have at least one English uppercase letter (A-Z) // every index of password check with criteria, "A-Z"
- Have at least one English lowercase letter (a-z) // every index of password check with criteria, "a-z"
- Have at least one number (0-9) // every index of password check  with criteria, "0-9"
- Have at least one of the following non-alphanumeric symbols: ("!", "#", "$", "%", ".", "*", "&") // every index of password check
- Must not be any previous password in the passwords array. 

You must breakdown this problem in order to solve it. Find one test case first and get that working
*/

const isValidPassword = require("./password-validator");
test("password has at least 5 characters", () => {
    // Arrange
    const password = "12345";
    // Act
    const result = isValidPassword(password);
    // Assert
    expect(result).toEqual(false);
}
);

test("should contain a capital letter A-Z", () => {
    const password = "156g*";
    const result = isValidPassword(password);
    expect(result).toEqual(false);
});

test("should not use previous password in the passwords array", () => {
    const password = "A0c&9";
    const oldPassword = ["Cv12&", "A0c&9"];
    const result = isValidPassword(password,oldPassword);
    expect(result).toEqual(false);
})