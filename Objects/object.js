// 1. Object banao
let person = {
    name: "Lokendra",
    age: 24,
    city: "Jaipur",
    isStudent: true
};


console.log(person.name);  
console.log(person.age);   

// 
console.log(person["city"]); 

// Value change karo
person.age = 25;
console.log(person.age); 

// Nai key add karo
person.email = "lokendra@gmail.com";
console.log(person.email);

//  Object in array
let students = [
    { name: "Lokendra", marks: 75 },
    { name: "Rahul", marks: 45 },
    { name: "Priya", marks: 90 }
];

// Pass students nikalo
let passStudents = students.filter(student => student.marks >= 50);
console.log(passStudents);

// Har student ka naam
students.forEach(student => console.log(student.name));