let balance = 500;
let transferAmount = 200;

function checkBalance() {
  return new Promise((resolve, reject) => {
    if (balance >= transferAmount) {
      resolve("Done");
    } else {
      reject("Insufficient funds");
    }
  });
}

function deductAmount() {
  return new Promise((resolve, reject) => {
    if (balance >= transferAmount) {
      balance -= transferAmount; 
      resolve("Amount deducted");
    } else {
      reject("Failed to deduct amount");
    }
  });
}

function confirmTransaction() {
  return new Promise((resolve, reject) => {
    if (balance >= 0) {
      resolve("Transaction complete");
    } else {
      reject("Transaction not confirmed");
    }
  });
}

console.log("-----BANK TRANSACTION SIMULATOR-----");

checkBalance()
  .then(() => deductAmount())
  .then(() => confirmTransaction())
  .then((result) => {
    console.log(result); 
    console.log("Remaining balance:", balance);
  })
  .catch((error) => console.log(error));