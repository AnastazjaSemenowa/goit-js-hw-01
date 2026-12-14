function getElementWidth(content, padding, border) {
    const totalWidth = content + padding * 2 + border * 2;
    return totalWidth;
}

console.log(getElementWidth(100, 10, 5)); // 130