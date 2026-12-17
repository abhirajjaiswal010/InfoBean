/*
===================================
5. ATM WITHDRAWAL SYSTEM
===================================

Question:
An ATM system processes withdrawal requests. The system
should take account balance, withdrawal amount, and PIN
status (correct or incorrect) as input.

If the balance is greater than or equal to the withdrawal
amount, then check the withdrawal limit.

If the withdrawal amount is less than or equal to 10000,
then check the PIN.

If the PIN is correct, display "Transaction Successful";
otherwise, display "Invalid PIN".

If the withdrawal amount exceeds 10000, display
"Limit Exceeded".

If the balance is less than the withdrawal amount,
display "Insufficient Balance".

Input:
Balance = 20000
Withdrawal Amount = 8000
PIN = correct

Output:
Transaction Successful

NOTE: Complete the assignment using Nested if-else
statements only.

*/

let account_balance = Number(prompt("Entre A/C Balance "));

let withdrawal_amt = Number(prompt("Enter withdrawal Amount "));

let status = null;

if (account_balance >= withdrawal_amt) {
  if (withdrawal_amt <= 10000) {
    let pin = prompt("Enter Pin Status (correct or incorrect) ").toLowerCase();
    if (pin == "correct") {
      status = "Transaction Successful";
    } else {
      status = "Invalid PIN";
    }
  } else {
    status = "Limit Exceeded";
  }
} else {
  status = "Insufficient Balance";
}

alert(`Status : ${status}`);
