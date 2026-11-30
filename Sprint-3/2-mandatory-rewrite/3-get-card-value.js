function getCardValue(card) {
    // replace with your code from key-implement
    return 11;
}
module.exports = getCardValue;

function getCardValue(card) {
    const rank = card.slice(0, -1); // Extract the rank (all characters except the last one)
    if (rank === "A") return 11;
    if (["J", "Q", "K"].includes(rank)) return 10;
    const numericValue = parseInt(rank);
    if (!isNaN(numericValue) && numericValue >= 2 && numericValue <= 10) {
        return numericValue;
    }
    throw new Error("Invalid card rank.");
}