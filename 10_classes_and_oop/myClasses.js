// class User{
//     constructor(username , email ,password){
//           this.username = username;
//           this.email = email;
//           this.password= password;
//     }

//     encryptPassword(){
//         return `${this.password}BBC`
//     }
//     changeUserName(){
//         return `${this.username.toUpperCase()}`
//     }
// }
// const chai = new User("usman","usman@gmail.com",123);
// console.log(chai.encryptPassword()); //123BBC
// console.log(chai.changeUserName()); // USMAN

//behind the scene

function User(username , email ,password){
          this.username = username;
          this.email = email;
          this.password= password;
}

User.prototype.encryptPassword=function(){
       return `${this.password}BBC`
}
User.prototype.changeUserName=function(){
       return `${this.username.toUpperCase()}`
}


const tea = new User("usman","usman@gmail.com",123);
console.log(tea.encryptPassword()); //123BBC
console.log(tea.changeUserName()); // USMAN

