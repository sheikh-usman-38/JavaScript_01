function setUserName(username){
   this.username = username;
   console.log("function is call");
}
function myFun(username, email,password){
    setUserName.call(this,username);
    this.email= email;
    this.password = password;
}
let chai = new myFun("hussan","hassan@gmail.com",67);
console.log(chai); //output:
//function is call
//myFun { username: 'hussan', email: 'hassan@gmail.com', password: 67 }

/*
.call() is a method that allows you to:

Run a function immediately

Decide what this will be inside that function

Pass arguments to the function
*/