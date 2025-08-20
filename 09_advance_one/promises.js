let promise = new Promise((res ,rej)=>{
  //Do an async task
  //DB calls ,cryptograpy ,network
  setTimeout(()=>{
   //  console.log("hello world");
     res();
  },1000)
})
promise.then(()=>{
    //console.log("successful")
     });

//Also write this way

new Promise((res ,rej)=>{
  setTimeout(()=>{
   //  console.log("hello world");
     res();
  },1000)
}).then(()=>{
   // console.log("success");
})

//Another way
new Promise((res ,rej)=>{
  setTimeout(()=>{
     res({name:"usman", email: "usman@gmail.com"})
  },1000)
}).then((user)=>{
   // console.log(user); //Output { name: 'usman', email: 'usman@gmail.com' }
})


new Promise((resolve ,reject)=>{
    setTimeout(()=>{
      let error = false;
  if(!error){
    resolve({username:"usman",price:"100k" })
  }else{
    reject("Error: Something went Wrong");
  }
    })
  
}).then((user)=>{
   console.log(user);
   return user.username; //{ username: 'usman', price: '100k' }
}).then((username)=>{
    console.log(username); //usman
}).catch((err)=>{
  console.log(err);
}).finally(()=>{
    console.log("promise is either resolved or rejected");
})


// Another way 

const promiseTwo = new Promise((resolve ,reject)=>{
    setTimeout(()=>{
      let error = true;
  if(!error){
    resolve({username:"JavaScript",price:"100k" })
  }else{
    reject("Error: js went Wrong");
  }
    }
)})

async function consumePromiseTwo(){
  try{
      const responce = await promiseTwo;
  console.log(responce)
  }catch(err){
    console.log(err); //Error: js went Wrong
  }

}
consumePromiseTwo();


// async function getAllUser(){
//   try{
//        const responce = await fetch("https://jsonplaceholder.typicode.com/users");
//            const data =await responce.json();
//           console.log(data);
//   }catch(err){
//     console.log(err);
//   }

// }
// getAllUser();

//Using Promise 

fetch("https://api.github.com/users/hiteshchoudhary") // fetch return promise so we donot need to intialize promise here we direct chain .then
.then((responce)=>{
  return responce.json();
})
.then((data)=>{
   console.log(data);
})
.catch((err)=> console.log(err));