const prompt = require("prompt-sync")();

let balance = 1000;

while (true){
  const choice = Number(prompt("\n1. Deposit\n2. Withdraw\n3. Check balance\n4. Exit\nChoose an option: "));

  switch (choice){
    case 1:{
      const amount = Number(prompt("Amount to deposit: "));
      if (amount > 0){
        balance += amount;
        console.log(`Deposited #${amount}. New balance: #${balance}`);
      } else{
        console.log("Invalid amount.");
      }
      break;
    }
    case 2:{
      const amount = Number(prompt("Amount to withdraw: "));
      if (amount <= 0){
        console.log("Invalid amount.");
      } 
      else if (amount > balance) {
        console.log(`Insufficient funds. Your balance is #${balance}`);
      } 
      else{
        balance -= amount;
        console.log(`Withdrew #${amount}. New balance: #${balance}`);
      }
      break;
    }
    case 3:
      console.log(`Your balance is #${balance}`);
      break;
    case 4:
      console.log("Goodbye!");
      process.exit(0);
    default:
      console.log("Invalid option, try again.");
  }
}
