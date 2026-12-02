const prompt = require("prompt-sync")();

const people = Number(prompt("Number of People: "));

const type = prompt("Pizza type (Sapa size, Small Money, Big boys, Odogwu): ").toLowerCase();

let slicesPerBox = 0;
let pricePerBox = 0;

switch (type) {
  case "sapa size":
    slicesPerBox = 4;
    pricePerBox = 2500;
    break;

  case "small money":
    slicesPerBox = 6;
    pricePerBox = 2900;
    break;

  case "big boys":
    slicesPerBox = 8;
    pricePerBox = 4000;
    break;

  case "odogwu":
    slicesPerBox = 12;
    pricePerBox = 5200;
    break;

  default:
    console.log("Invalid pizza type.");
    process.exit(1);
}

let boxes = (people - (people % slicesPerBox)) / slicesPerBox;
if (people % slicesPerBox > 0){
  boxes = boxes + 1;
}

const leftOver = (boxes * slicesPerBox) - people;
const totalPrice = boxes * pricePerBox;

console.log("Number of boxes of pizza to buy = " + boxes + " boxes");
console.log("Number left over slices after serving = " + leftOver + " slices");
console.log("Price = " + totalPrice);
