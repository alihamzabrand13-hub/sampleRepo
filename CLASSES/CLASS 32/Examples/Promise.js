
console.log("Start");
const myPromise= new Promise((resolve,reject)=>{
    let success=true;
    for(let i=0; i<10; i++){
        success=true;
    }
    if(success){
        resolve("Promise completed")
    }
    else{
        reject("Promise Failed")
    }
});
myPromise.then((result)=>{
    console.log(result);
})
.catch((error)=>{
    console.log(error);
})
.finally(()=>{
    console.log("Eiither way, Welcome :");
});
console.log("End");