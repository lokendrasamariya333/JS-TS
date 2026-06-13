export {};

//  promise 
let examResult: Promise<string> = new Promise((resolve, reject) => {
    let marks: number = 75;
    if(marks >= 50) {
        resolve("Pass ho gaye");
    } else {
        reject("Fail ho gaye");
    }
});

// 2. Async /await
async function getResult(): Promise<void> {
    try {
        let result: string = await examResult;
        console.log(result);
    } catch(err) {
        console.log(err);
    }
}
getResult();
