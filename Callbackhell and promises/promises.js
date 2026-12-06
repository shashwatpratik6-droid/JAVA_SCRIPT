// let promise = new Promise((resolve,reject) =>{
//     console.log("I am a promise")
//     reject("Got an error")
//     resolve(123) 
// }

// function asynFunc(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             console.log("Some Data 1");
//             resolve("Success")
//         },5000)
//     })
// }
// function asynFunc2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             console.log("Some Data 2");
//             resolve("Success")
//         },5000)
//     })
// }

// console.log("function data 1")
// let p1 = asynFunc();
// p1.then((result)=>{
//     console.log(result)
// })

// console.log("function data 2")
// let p2 = asynFunc2();
// p2.catch((error)=>{
//     console.log(error)
// })




// function getData(data,getDatas){
//     return new Promise((resolve,reject)=>
//     setTimeout(()=>{
//         resolve("Success")
//         console.log("Data",data);
//         if(getDatas){
//             getDatas()
//         }
//     },5000)  )  
// }
// // This pyramid structure or the nested callbacks is known as callback hell
// getData(1,() => {
//     console.log("Getting data2...")
//     getData(2,()=>{
//         console.log("Getting data3...")
//         getData(3,()=>{
//             console.log("Getting data4...")
//             getData(4)
//         })
//     })
// })




// function api(){
//     return new Promise((resolve,reject)=>{
//        setTimeout(()=>{
//         console.log("Weather Data")
//         resolve(200)
//        },2000)
//     })
// }

// async function getWeatherData(){
//     await api();
//     await api();
//     await api();
// }
// getWeatherData();


(function getData(dataId){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("Data:",dataId)
            resolve("Success")
        },4000)
    })
})()

// (async function getAllData(){
//     await getData("Data 1")
//     await getData("Data 2")
// })()

