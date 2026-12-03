const prompt = require("prompt-sync")();

function properBreakfast(num){
  const endResult = [];

  for (let index = 0; index < num.length; index++){
    if (num[index] % 2 === 0){
      endResult[index] = true;
    } 
    else{
      endResult[index] = false;
    }
  }
  return endResult;
}

const input = prompt("Enter numbers separated by commas (e.g. 1,2,3,4): ");
const piecesOfCollection = input.split(",");

const numbers = [];
for (let i = 0; i < piecesOfCollection.length; i++){
  numbers[i] = Number(piecesOfCollection[i]);
}

const answer = properBreakfast(numbers);
console.log(answer);
