console.log("hello my name is sai");
const newElement = document.createElement("h2"); // Here it will return a new object here
newElement.textContent = "im a content creator";
newElement.id = "second";
console.log(newElement);

const element = document.getElementById("first");
// we can add the elements after the id that we select using "after" and we can add the element befor the id we select "before"
// element.after(newElement);
element.before(newElement);

// We can also set the attributes to them 
newElement.setAttribute("hello"," ji");

const newElement2 = document.createElement("h3");
newElement2.textContent = "diwali hey abb";
newElement2.id = "third";
newElement2.className = "right"; // we dont use .class becuase class is a reservedWord
// we can concatenate thenm also 
// newElement2.className += "holi"; -> we get the concatenation
newElement2.className += " holi"; // It will add another name for the class as holi if we give the spaces for it  and returns a list for us
console.log(newElement2.className); 

// we can add and remove the names for the classes using the builtIn methods that are applied on the ClassList - add and remove methods

newElement2.classList.add("hi");
newElement2.classList.add("hello");
newElement2.classList.remove("hi");
console.log(newElement2);


// --- using the unorderred list 
const list = document.createElement("li");
list.textContent = "Milk";

const unorderdElement = document.getElementById("listing");
// I has to add the children to the ul as we have the body and its children were the h1 h2 and the ul and etc.. and similarly the ul have the children
// so we will append it using .append method
// append adds the element at the last
unorderdElement.append(list);
// we can also attach multiple things at the same time
// unorderdElement.append(list, list2);


// It will get and appened to the UL 
// To add the same item at the starting irrespective of other elements we use the prepend method
const list2 = document.createElement("li");
list2.textContent = "Bread";
unorderdElement.prepend(list2);

// adding in between using the after and before in the list
const list3 = document.createElement("li");
list3.textContent = "paneer";
list2.after(list3);

// If i dont have the acess of list - list
// i has to do one thing 1. print the unorderdElement - get the children
// get the children 
console.log(unorderdElement);
console.log(unorderdElement.children);
// It have the array or list of it's children where we can select the children 
console.log(unorderdElement.children[0]);
console.dir(unorderdElement.children[0]);
// now i can select to those and add the element where ever i want now.
const list4 = document.createElement("li");
list4.textContent = "cheese";
unorderdElement.children[2].append(list4);


// -------- how we do the above in real world ------ 
// we have some backend data in the form of array and in frontend we have the ul for example 

const arr = ["milk", "Paneer", "Tofu", "Cheese", "Almonds"];
const elements = document.getElementById("exampleForArray");
console.log(exampleForArray);
for(let element of arr) {
    const ele = document.createElement("li");
    ele.textContent = element;
    elements.append(ele);
}



