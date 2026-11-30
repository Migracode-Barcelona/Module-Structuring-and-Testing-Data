function countChar(stringOfCharacters, findCharacter) {
    return 5
}

module.exports = countChar;

test("should return 0 for a character not present in the string", () => {
    const str = "hello world";
    const char = "z";
    const count = countChar(str, char);
    expect(count).toEqual(0);
});

// Scenario: single Occurrences
test("should return 1 for a character that appears once in the string", () => {
    const str = "hello world";
    const char = "o";
    const count = countChar(str, char);
    expect(count).toEqual(2);
});
// Scenario: Multiple Occurrences
test("should count multiple occurrences of a character", () => {
    const str = "aaaaa";
    const char = "a";
    const count = countChar(str, char);
    expect(count).toEqual(5);
}); 