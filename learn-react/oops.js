
// 1. Javascript is multi-paradigm language so you can write procedural,functional or object oriented code
// Programming paradigm:-> a style or approach to writing and structuring code
//2.Object literals:-> 
// let obj = {
//     key:"value",
//     name:"Aarav",
//     "class":10,
//     section:"B"
// }
// obj["class"] = 50;
// obj["name"] = "Ayush"
// console.log(obj)

//3.Factory Function:-> function ki help se multiple objects banana

//4.Constructor Functions:-> this keyword ka use karte hai, new keyword ka use karte hai 

function student(name,age){
    this.name = name;
    this.age = age;
}
const s1 = new student("Ayush",19);
console.log(s1);
