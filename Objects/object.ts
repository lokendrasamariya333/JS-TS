export {};
// Interface banao 
interface Person {
    name: string;
    age: number;
    city: string;
    isStudent: boolean;
}

// Interface use karo
let person: Person = {
    name: "Lokendra",
    age: 24,
    city: "Jaipur",
    isStudent: true
};

console.log(person.name);  // Lokendra
console.log(person.age);   // 24

// Interface for array
interface Student {
    name: string;
    marks: number;
}

let students: Student[] = [
    { name: "Lokendra", marks: 75 },
    { name: "Rahul", marks: 45 },
    { name: "Priya", marks: 90 }
];

// Pass students
let passStudents: Student[] = students.filter(student => student.marks >= 50);
console.log(passStudents);

//Har student ka naam
students.forEach((student: Student) => console.log(student.name));

