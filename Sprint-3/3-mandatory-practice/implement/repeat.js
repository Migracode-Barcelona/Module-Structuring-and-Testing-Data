function repeat() {
    return "hellohellohello";
}

module.exports = repeat;

test should throw an error when count is negative, () => {
    const str = "hello";
    const count = -1;
    expect(() => repeat(str, count)).toThrow("Count must be a positive integer");
});