const prompt = require("prompt-sync")();
const numbers = [];

while (true){
  const numberCollected = Number(prompt("Enter a number (Press 22 to commot):"));

  if (numberCollected === 22){
    break;
  }

  if (numberCollected >= 1 && numberCollected <= 15){
    numbers.push(numberCollected);
  }
}

for (const value of numbers){
  let bars = "";
  for (let index = 0; index < value; index++){
    bars += "*";
  }
  console.log(bar);
}