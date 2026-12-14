function getShippingMessage(country, price, deliveryFee) {
    const totalPrice = price + deliveryFee;
    const message = `Shipping to ${country} will cost ${totalPrice} credits.`;
    return message;
}

console.log(getShippingMessage("China", 100, 20)); // "Shipping to China will cost 120 credits."