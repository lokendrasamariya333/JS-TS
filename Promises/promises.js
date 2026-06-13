//  promise
let examResult = new Promise((resolve, reject) => {
    let marks = 75;
    if(marks >= 50) {
        resolve("Pass ho gaye");
    } else {
        reject("Fail ho gaye");
    }
});

//  Async/await 
async function getResult() {
    try {
        let result = await examResult;
        console.log(result);
    } catch(err) {
        console.log(err);
    }
}
getResult();


 