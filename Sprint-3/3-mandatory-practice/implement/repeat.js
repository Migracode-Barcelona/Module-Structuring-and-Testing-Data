/*
function repeat() {
    return "hellohellohello";
} */

function repeat(str, count) {
    if (count < 0) {
        return "error"
    }
    return str.repeat(count);
}

module.exports = repeat;

console.log(repeat("cat", -1));