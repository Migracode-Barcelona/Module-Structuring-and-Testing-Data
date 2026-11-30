/* 
Password Validation

Write a program that should check if a password is valid
and returns a boolean

To be valid, a password must:
- Have at least 5 characters.
- Have at least one English uppercase letter (A-Z)
- Have at least one English lowercase letter (a-z)
- Have at least one number (0-9)
- Have at least one of the following non-alphanumeric symbols: ("!", "#", "$", "%", ".", "*", "&")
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
    expect(result).toEqual(true);
}
);
test ("password has at least one uppercase letter", () => {
expect(isValidPassword("abcde")).toEqual(false);
expect(isValidPassword("Abcde")).toEqual(true);


const isValidPassword = require("./password-validator");
test("password has at least 5 characters", () => {
    // Arrange
    const password = "12345";
    // Act
    const result = isValidPassword(password);
    // Assert
    expect(result).toEqual(true);
}
);
test ("password has at least one uppercase letter", () => {
expect(isValidPassword("abcde")).toEqual(false);
expect(isValidPassword("Abcde")).toEqual(true);
});
test ("password has at least one lowercase letter", () => {
expect(isValidPassword("ABCDE")).toEqual(false);
expect(isValidPassword("Abcde")).toEqual(true);
});
test ("password has at least one number", () => {
expect(isValidPassword("Abcde")).toEqual(false);
expect(isValidPassword("Abcde1")).toEqual(true);
});
test ("password has at least one special character", () => {
expect(isValidPassword("Abcde1")).toEqual(false);
expect(isValidPassword("Abcde1!")).toEqual(true);
});
test ("password is not a previous password", () => {
expect(isValidPassword("Abcde1!")).toEqual(true);
expect(isValidPassword("Abcde1!")).toEqual(false);
}); 