const descripter = Object.getOwnPropertyDescriptor(Math,"PI")
//console.log(descripter);
/*
🔹 Object.getOwnPropertyDescriptor()
👉 In short:
Object.getOwnPropertyDescriptor(obj, property) tells you 
the hidden rules behind that property.

👉 It returns the description (metadata) of a property of an object.
This includes info like:

value → actual value of the property

writable → can we change it?

enumerable → will it show up in loops?

configurable → can we delete or redefine it?
*/

const chai = {
    name: "ginger Chai",
    price: 250,
    isAvailable: true,
    readyChai:function(){
    console.log("Chai is not made");
    }
};
//console.log(Object.getOwnPropertyDescriptor(chai,"name"));

//Output: 
 /*{
  value: 'ginger Chai',
  writable: true,
  enumerable: true,
  configurable: true
}*/

Object.defineProperty(chai ,'name',{
     writable: true,
  //enumerable: false,
})
console.log(Object.getOwnPropertyDescriptor(chai,"name"));
//Output: 
 /*{
  value: 'ginger Chai',
  writable: false,
  enumerable: false,
  configurable: true
}*/

//for apply loop in Object

//Objects → not iterable directly.
//Object.entries(obj) → makes them iterable as an array

for (let [key, value] of Object.entries(chai)) {
    if(typeof value !== "function"){
       console.log(`${key} : ${value}`);
    } 
   
}