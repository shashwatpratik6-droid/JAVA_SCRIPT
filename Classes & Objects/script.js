const students = {
    fullName:"Shashwat Pratik",
    marks : 72,
    printMarks: function (){
        console.log("Marks = ", this.marks) // here this is used as students in place of students we write this to get the marks
    }
}

console.log(students)


// here these types of objects in which there is properties as well as methods(functions)