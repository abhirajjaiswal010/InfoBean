
let string = "aaabbbbccddeee";
let highest = -Infinity;
let ans=null
let second_highest = -Infinity;
// let ans = null;

for (let ch of  string){
    // console.log(ch)

    let count=0
    for(let ch2 of string){
        if (ch==ch2){
            count++
        }

    }
    if (count>highest){
        highest=count
        ans=ch
    }
}


console.log(highest);
console.log(ans);

