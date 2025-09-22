
const p1 = Promise.reject("I will always trigger error block or catch block");
const p2 = Promise.resolve("I will always trigger main block");
const p3 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise 3 successfully");
    }, 4000);
});

// Promise.all

// const promises = Promise.all([p1,p2,p3]);
// console.log(
//     promises.then((data) => {
//         console.log(data);
        
//     }).catch((error) => {
//         console.log(error);
        
//     })
// );

// promise Settled

// const promises = Promise.allSettled([p1,p2,p3]);
//     promises.then((data) => {
//         console.log(data);
        
//     }).catch((error) => {
//         console.log(error);
        
//     }


//     )
// promise Race

const promise4 = Promise.race([p1, p3]);
promise.then((data) => {
    console.log(data);
    
}).catch((error) => console.log(error));