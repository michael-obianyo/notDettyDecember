const prompt = require("prompt-sync")();
const secret = 42;
let guess;

do{
  guess = Number(prompt("Enter your guess:"));

  if (guess > secret){
    console.log("Guyy Too high!");
  }
  if (guess < secret){
    console.log("Guyy Too low!");
  }
} while (guess !== secret);

console.log("Correct! You got it.");
