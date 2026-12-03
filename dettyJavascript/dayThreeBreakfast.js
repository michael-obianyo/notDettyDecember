const prompt = require("prompt-sync")();

function splitingOfWords(sentence){
  let cleanSentence = sentence.trim();
  let words = cleanSentence.split(" ");
  return words;
}

let inputCollected = prompt("Enter a sentence: ");
let result = splitingOfWords(inputCollected);

console.log(result);
