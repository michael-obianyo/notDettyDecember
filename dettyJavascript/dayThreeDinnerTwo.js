const prompt = require("prompt-sync")();

let b = 0;
const a = prompt("Enter a sentence please: ").split(" ");

for (let i = 0; i < a.length; i++) {
  if (a[i].length >= 5) {
    b += 1;
  }
}

console.log(b);
