

let fruits = ["mango", "apple", "banana"];

console.log(fruits[0]); 

fruits.push("grapes");
console.log(fruits);

fruits.pop();
console.log(fruits);

fruits.unshift("strawberry");
console.log(fruits);

fruits.shift();
console.log(fruits);

console.log(fruits.length);

console.log(fruits.indexOf("apple")); 

console.log(fruits.includes("mango")); 

let numbers = [1, 2, 3, 4, 5];
let doubled = numbers.map(num => num * 2);
console.log(doubled); 

let evens = numbers.filter(num => num % 2 === 0);
console.log(evens); 

fruits.forEach(fruit => console.log(fruit));