let salary = 40000;
let credit_score = 720;
let existing_loan = 1;
let status=null

if (salary >= 3000) {
  if (credit_score >= 750) {
    status="Your Loan Approved"
  } else {
    if (existing_loan < 2) {
      status="Loan conditionally approved"
    } else {
      stauts="rejected"
    }
  }
}
else{
    status="Rejected"
}

console.log(`Load Staus ${status}`);
