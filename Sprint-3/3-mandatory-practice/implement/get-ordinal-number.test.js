const getOrdinalNumber = require("./get-ordinal-number");
// In this week's prep, we started implementing getOrdinalNumber

// continue testing and implementing getOrdinalNumber for additional cases
// Write your tests using Jest - remember to run your tests often for continual feedback

// Case 1: Identify the ordinal number for 1
// When the number is 1,
// Then the function should return "1st"

test("should return '1st' for 1", () => {
    expect(getOrdinalNumber(1)).toEqual("1st");
    });

test("should return '22nd' for 22", () => {
    expect(getOrdinalNumber(22)).toEqual("22nd");
    });

test("should return '100th for 100", () => {
    expect(getOrdinalNumber(100)).toEqual("100th");
    });

    // show 1 failed, without exceptional case for 11,12 and 13.