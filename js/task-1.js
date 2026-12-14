function makeTransaction(quantity, pricePerDroid) {
    const message = `You ordered droids worth ${quantity * pricePerDroid} credits.`;
    return message;
}

console.log(makeTransaction(5, 100)); // "You ordered droids worth 500 credits."