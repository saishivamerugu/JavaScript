// Variables : how we add the variables

let name = "Rohit";
let age = 20;
age = 30; // in let we can change the keyword
console.log(name, age);

const account = 1234; // we cant change the value of a variable if we make it const
console.log(account);

// --------------------

var a = 10;
a = 20;
console.log(a);

// ------ difference between var and let 

var variable = 10;
var variable = 20;
var variable = 30;
// ----- we can declare the same variable any number of times  but we cant run the let again redeclaring them again 

// let age = 20;  -> gives the error 

if(true){
    var num = 20; //can  i acess this outside the block ?
} console.log(num); // -> we can acess it out side the scope also it wont respsect the scope 

// It only respects the functional scope and global scope - var
function fun(){
    var an = 90; // Its life ends here
    console.log();
}
// console.log(an); -> gives the error


if(true){
    let c = 90;
}  console.log(c);
// we cant acess 