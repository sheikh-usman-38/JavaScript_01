class User{
    constructor(username){
        this.username = username
    }
    logMe(){
          console.log(`Name is ${this.username}`);
    }
  static createId(){
        console.log(Math.floor(Math.random()*100+1));
    }
}
class Teacher extends User{
    constructor(username ,email ){
        //super keyword take properties of parent class
     super(username);
     this.email= email;
    
    }
   
}
User.createId(); // So Here it give random id
const iPhone = new Teacher("iPhone","Iphone@gmail.com");
iPhone.createId(); // But Here it give an error

/*
⚡ So yes, you can think of static as common / generic, 
jo class ke sath hota hai, har object ke liye alag se nahi banta.
*/