function getData(data,getDatas){
    setTimeout(()=>{
        console.log("Data",data);
        if(getDatas){
            getDatas()
        }
    },2000)

}

getData(1,() => {
    getData(2,()=>{
        getData(3,()=>{
            getData(4)
        })
    })
})