let promise = new Promise((resolve,reject) =>{
    console.log("I am a promise")
    reject("Got an error")
    resolve(123) 
})