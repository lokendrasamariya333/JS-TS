export {};
let fruits: string[] = ["mango", "apple", "banana"];
let numbers: number[] = [1, 2, 3, 4, 5];

 
fruits.push("grapes");
console.log(fruits);

 
let doubled: number[] = numbers.map(num => num * 2);
console.log(doubled);  

 
let evens: number[] = numbers.filter(num => num % 2 === 0);
console.log(evens);  

 
fruits.forEach((fruit: string) => console.log(fruit));