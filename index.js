

var students = ["Ali", "Sara", "Ahmed", "Zain", "Fatima"];


console.log("First student:", students[0]);


console.log("Last student:", students[students.length - 1]);


students.push("Hassan");
console.log("After push:", students);


students.pop();
console.log("After pop:", students);


console.log("All students:");
for (var i = 0; i < students.length; i++) {
    console.log((i + 1) + ".", students[i]);
}




var school = {
    name: "Greenwood Academy",
    location: "Lahore",
    students: 500
};


console.log("School name:", school.name);


console.log("School location:", school.location);


school.email = "info@greenwood.edu";
console.log("After adding email:", school);

school.students = 650;
console.log("After changing students:", school);



function greet(name) {
    return "Hello, " + name + "! Welcome to our school.";
}

console.log(greet("Ali"));
console.log(greet("Sara"));



function addNumbers(num1, num2) {
    return num1 + num2;
}

console.log("Sum of 5 and 10:", addNumbers(5, 10));
console.log("Sum of 20 and 30:", addNumbers(20, 30));