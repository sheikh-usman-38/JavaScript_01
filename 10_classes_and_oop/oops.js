const user = {
    username: "hitesh",
    loginCount: 8,
    signedIn: true,

    getUserDetails: function(){
        //console.log("Got user details from database");
        // console.log(`Username: ${this.username}`);
        console.log(this);
    }

}



//console.log(user.username)
//console.log(user.getUserDetails());
// console.log(this);


function User(username, loginCount, isLoggedIn){
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn

    this.greeting = function(){
        console.log(`Welcome ${this.username}`);

    }

    return this
}

const userOne = new User("hitesh", 12, true);
const userTwo = new User("ChaiAurCode", 11, false);
console.log(userOne);  // Output:  
// User {
//   username: 'hitesh',
//   loginCount: 12,
//   isLoggedIn: true,
//   greeting: [Function (anonymous)]
// }//
console.log(userOne.constructor);  // [Function: User]

//console.log(userTwo);


// new keyword  create empty object and we say that object is instance
// and constructor function call using new keyword
// constructor is reference on own function 


