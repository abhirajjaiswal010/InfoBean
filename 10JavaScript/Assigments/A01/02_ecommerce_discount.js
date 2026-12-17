/* 2. An e-commerce website provides discounts based on the cart value and user type.
The system should take cart value and user type (premium or regular) as input.
 If the cart value is greater than or equal to 5000, then check the user type. If the user is premium,
 apply a 20% discount; otherwise, apply a 10% discount. If the cart value is less than 5000,
then check if it is greater than or equal to 2000. If yes, apply a 5% discount; otherwise,
no discount is applied. Display the final payable amount.

Input:
Cart Value = 6000
User Type = Premium

Output:
Final Amount = 4800 */

let cart_value = Number(prompt("Enter Cart Value "));
let user_type = prompt("Enter User Type   ").toLowerCase();
let final_amt = null;

if (cart_value >= 5000) {
  if (user_type == "premium") {
    final_amt = cart_value * 0.8;
  } else {
    final_amt = cart_value * 0.9;
  }
} else {
  if (cart_value >= 2000) {
    final_amt = cart_value * 0.95;
  }
}

console.log(`Final Amount : ${final_amt}`);
