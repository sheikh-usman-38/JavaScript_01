//A getter is a function inside an object or class 
// that is used to get (read) the value of a property.

//But the cool thing is → it looks like you’re just
//  accessing a property, not calling a function.

//A setter is a function inside an object or class that is
//  used to set (update/change) the value of a property.

//It also looks like normal property assignment, but behind
//  the scenes, a function runs.
class User{
    constructor(email ,password){
        this._email = email;
        this.pass = password;
    }
    get email(){
        return this._email;
    }
    set email(value){
         this.email;
    }
    get password(){
        return this.pass;
    }
    //IN setter we donot return its by default return
    set password(value){
        this.pass
    }

}

const usman = new User("usman@gmail.com",1234);
console.log(usman.pass);
console.log(usman.email);