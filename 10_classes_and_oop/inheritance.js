class User{
    constructor(username){
        this.username = username
    }
    logMe(){
          console.log(`Name is ${this.username}`);
    }
}
class Teacher extends User{
    constructor(username ,email ,password){
        //super keyword take properties of parent class
     super(username);
     this.email= email;
     this.password = password;
    }
    addCourse(){
        console.log(`course name is ${this.username}`);
    }
}
const chai = new Teacher("javaScript","java@gmail.com",123);
chai.addCourse(); //course name is javaScript
chai.logMe();  //Name is javaScript


const masalaChai = new User("masalaChai");
masalaChai.logMe(); //Name is masalaChai
// Instance:
//It is a keyword in Java that checks if an object belongs to a
//  particular class or its parent classes.
//************instanceof means “is this object an instance of this class?”************/
console.log(chai instanceof Teacher); //true
console.log(chai instanceof User);//true
console.log(masalaChai instanceof Teacher);//false

