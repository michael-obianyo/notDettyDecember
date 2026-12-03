const prompt = require("prompt-sync")();

function properBreakfastJuice(words){
  const lengths = [];

  for (let index = 0; index < words.length; index++){
    let cleanWord = words[index];
    let wordLength = cleanWord.length;
    lengths[index] = wordLength;
  }

  return lengths;
}

const input = prompt("Enter words separated by commas (e.g. apple,banana,mango): ");
const words = input.split(",");

const answer = properBreakfastJuice(words);
console.log(answer);
