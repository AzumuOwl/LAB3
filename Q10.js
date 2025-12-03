function countWords(sentence) {
    const words = sentence.trim().split(/\s+/);
    return words.length;
}

console.log(countWords("JavaScript is fun"));