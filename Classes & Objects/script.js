const students = {
    fullName:"Shashwat Pratik",
    marks : 72,
    printMarks: function (){
        console.log("Marks = ", this.marks) // here this is used as students in place of students we write this to get the marks
    }
}

console.log(students)


// here these types of objects in which there is properties as well as methods(functions)

const employee = {
    calTax(){
        console.log("The tax is 20%")
    }
}

const shashwat = {
    salary:50000,
    calTax(){
        console.log("The tax is 30%")
    }
}
shashwat__proto__ = employee