// const id1 = symbol("id");
// console.log(id1);

const { log } = require("node:console");

// ----------------

//  Non primitve data types 
// array, object, funtion

let arr = [10,20,30,40,"Rohit", true];
console.log(arr);

let obj = {
    name : "ROhith",
    age : "23"
}; console.log(obj);

function add(){
    console.log("hello");
}; 
add();

// we can store the functions inside the variables 
let s = function subtract(){
    console.log("Hello s");
}
s();

// How to check the type of a function

console.log(typeof('a'));

console.log(typeof(5));

console.log(typeof obj);

console.log(typeof 123456789n);
console.log(typeof s);
console.log(typeof arr); // array we get as object 

// primitive data type is immutable - value cannot chaged once created

let a = 10; // keeps it as it is 
a = 20; // now a points to 20
console.log(a);




