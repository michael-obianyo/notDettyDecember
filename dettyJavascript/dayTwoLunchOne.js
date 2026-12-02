const prompt = require("prompt-sync")();

function isPrime(num){
  if (num < 2){
    return false;
  }
  for (let index = 2; index * index <= num; index++) {
    if (num % index === 0) {
      return false;
    }
  }
  return true;
}

const input = Number(prompt("Enter a input:"));

  if (isPrime(input)){
    console.log(`${input} is prime`);
  } 
  else{
    console.log(`${input} is not prime`);
  }

  let primesList = `Primes between 1 and ${input}: `;
  for (let indexAll = 2; indexAll <= input; indexAll++) {
    if (isPrime(indexAll)){
      primesList += `${indexAll} `;
    }
  }
  console.log(primesList);
