{
    
let student = {
    name: "Abhiraj",
    subjects: ["Java", "Python", "JavaScript"]
};

console.log(student?.subjects?.[0]);
console.log(student?.subjects?.[1]);
console.log(student?.subjects?.[2]);
console.log(student?.subjects?.[5]);

}