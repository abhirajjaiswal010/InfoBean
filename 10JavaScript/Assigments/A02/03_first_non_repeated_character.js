/* 3. Find the First Non-Repeated Character

Railway Ticket Fraud Detection System

The railway department generates ticket reference IDs automatically.

Sometimes, due to technical issues, many characters get repeated inside the ticket ID.

The department wants a Python program that finds the first character that appears only once in the string.

Example 1

Input:
aabbccddefg
Output:

```
e
``` */

// let string=prompt("Enter :")
let string=prompt("Enter :")
let flag=false


for (let i=0;i<string.length;i++){
    let count=0
    let ch=string.charAt(i)

    for(let j=0;j<string.length;j++){
        if (ch==string.charAt(j)){
            count++;
        }
    }

    if (count==1){
        alert(`repeat character : ${ch}`)
        flag=true
        break
    }

}

if(!flag){
    alert(`not found anything`)
}