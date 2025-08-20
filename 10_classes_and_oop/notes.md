// JavaScript and classes
// This file contains notes on JavaScript classes and object-oriented programming concepts.
// Classes in JavaScript are syntactical sugar over the existing prototype-based inheritance.
//js is prototype-based, language that allows for object-oriented programming.

Object Literal :
// An object literal is a comma-separated list of name-value pairs wrapped in curly braces.
 const person = {
   name: 'John',
   age: 30,
   greet: function() {
     console.log(`Hello, my name is ${this.name}`);
   }
 };


//*******************Classes*******************
//*******************Constructor Functions*******************
//******************Prototypes*******************
//******************Instances (new ,this)*******************
// Constructor Function:
// new keyword creates an instance of a class and we also say constructor function.So it help to make a new context for the function
// new keyword creates a new context for the function but this keyword used current context of the function. So this keyword overrides the value when we assign second time.
but new keyword creates a new object and assigns it.

// 4 pillars of OOP
// 1. Encapsulation (bundling data and methods together)
// 2. Abstraction (hiding implementation details)
// 3. Inheritance (reusing code from other classes)
// 4. Polymorphism (redefining methods in derived classes) many forms of the same method

// Prototype give access of new keyword and also give access of the classes(working bi huma prototype ki vaja se mili ha)



                           prototype
"Prototype JavaScript ka ek system hai jisme ek object dusre object ke properties aur methods ko reuse kar sakta hai bina duplicate banaye. Har function ke paas ek .prototype property hoti hai, jisme hum common methods store kar dete hain. Jab koi object koi property/method search karta hai aur apne paas nahi milta, to wo apne prototype me check karta hai — isko hum prototype chain bolte hain."

Real-life example (Hinglish):
"Prototype ko aap ek apartment building ka maintenance room samjho. Har resident (object) apna personal samaan rakhta hai apne flat me (own properties), lekin kuch cheezein common hoti hain jaise tools, vacuum cleaner, ya water pump jo maintenance room (prototype) me rakhe hote hain. Jab kisi resident ko screwdriver chahiye aur uske flat me nahi hai, to wo maintenance room (prototype) me jaake le aata hai. Is tarah sab residents (objects) ek hi tools set (methods) ko share karte hain, duplicate banane ki zarurat nahi hoti."

Short version you can tell in interview:
"Sir, JavaScript me prototype ek shared object hota hai jisme common properties aur methods rakhe jaate hain, taaki multiple objects unhe reuse kar saken. Agar ek object me property nahi milti, JavaScript uske prototype me search karta hai — is process ko prototype chain kehte hain."