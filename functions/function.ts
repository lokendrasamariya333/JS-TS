export {};
//  Normal function
function greet(name: string): string {
    return "Hello "+ name;
}
console.log(greet("Lokendra")); 

//  Arrow function
const add = (a: number, b: number): number => a + b;
console.log(add(5, 3)); 

