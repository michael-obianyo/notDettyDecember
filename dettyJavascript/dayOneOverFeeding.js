const prompt = require("prompt-sync")();

function dayOneOverFeeding(successfulDeliveries) {
  const basePay = 5000;
  let amountPerParcel = 0;

  if (successfulDeliveries < 50){
    amountPerParcel = 160;
  } 
  else if (successfulDeliveries <= 59){
    amountPerParcel = 200;
  } 
  else if (successfulDeliveries <= 69){
    amountPerParcel = 250;
  } 
  else{
    amountPerParcel = 500;
  }

  const totalWage = (successfulDeliveries * amountPerParcel) + basePay;
  return totalWage;
}


const successfulDeliveries = Number(prompt("Enter number of successful deliveries: "));

if (successfulDeliveries >= 0){
  console.log("Total wage = " + dayOneOverFeeding(successfulDeliveries));
} else{
  console.log("Please enter a whole number that is 0 or more.");
}