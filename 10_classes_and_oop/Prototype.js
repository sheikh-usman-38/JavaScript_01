// let myName = "hitesh     "
// let mychannel = "chai     "

// console.log(myName.trueLength);
//Solution write it below

let myHeros = ["thor", "spiderman"]

let heroPower = {
    thor: "hammer",
    spiderman: "sling",

    getSpiderPower: function(){
        console.log(`Spidy power is ${this.spiderman}`);
    }
}
//console.log(heroPower.getSpiderPower()); //Spidy power is sling

Object.prototype.usman = function(){
    console.log("Usman is present in all object");
}
Array.prototype.heyUsman = function(){
    console.log("Usman say Hello");
}
heroPower.usman(); //Usman is present in all object

//++++ objects cannot use Array.prototype methods beacuse object is not array ++++++++++++++
// heroPower.heyUsman();   TypeError: heroPower.heyUsman is not a function

//++++ Array can used Object.prototype methods because internally array also object +++
myHeros.usman();   //Usman is present in all object
myHeros.heyUsman();  //Usman say Hello


/*
Arrays are objects, but not all objects are arrays.
So arrays can use Object.prototype methods, but objects cannot use Array.prototype methods
*/

// Inheritance
// prototype inheritance

const User = {
    name: "chai",
    email: "chai@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    // Access property of teachingSupport by using __proto__
    __proto__: TeachingSupport
}
 // Access property of User in Teacher by using __proto__

Teacher.__proto__ = User

// modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher)


const userName ="MuhammadUsman    ";
String.prototype.getUserName =function(){
    console.log(this);
    console.log(`${this.trim().length}`);
}

userName.getUserName(); // output
//    [String: 'MuhammadUsman    ']   //   13
"usman".getUserName();