class hondaCars {
    constructor(type,milege){
        console.log(`Creating new object of type ${type} of milege ${milege}`)

    }
    start(){
        console.log("Start")
    }
    stop(){
        console.log("Stop")
    }
}

let bike = new hondaCars("spelender",50)
let car = new hondaCars("City Shine",100)