function getData(data,getDatas){
    setTimeout(()=>{
        console.log("Data",data);
        if(getDatas){
            getDatas()
        }
    },2000)

}
// This pyramid structure or the nested callbacks is known as callback hell
getData(1,() => {
    console.log("Getting data2...")
    getData(2,()=>{
        console.log("Getting data3...")
        getData(3,()=>{
            console.log("Getting data4...")
            getData(4)
        })
    })
})