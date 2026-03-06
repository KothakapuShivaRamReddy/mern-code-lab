import { checkBalance,deposit,withdraw,showTransactions } from "./page32b.js";
let customers = [
  {
    id: 1,
    name: "John",
    balance: 5000,
    transactions: [],
  },
  {
    id: 2,
    name: "Amy",
    balance: 5000,
    transactions: [],
  },
];
// deposit(1, 1500);
// checkBalance(1);
deposit(1, 1000);
checkBalance(1);
withdraw(1,20000)
checkBalance(1);
showTransactions(1)