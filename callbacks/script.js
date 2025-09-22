// Synchonous programming

// console.log("get");
// console.log("Set");
// console.log("Ready");
// console.log("Go");


// asynchronous prgramming

// console.log("get");
// setTimeout(() => {
//     console.log("set");
    
// }, 2000);
// console.log("ready");
// console.log("go");


// callback

// function logGet(){
//     console.log("get");
    
// }
// logGet();

// function logSet(callback){
//     setTimeout(() => {
//     console.log("set");
//     callback();
//     }, 2000);
    
// }
// logSet(logReadyAndGo);

// function logReadyAndGo(){
//     console.log("ready");
//     console.log("go");

// }

// ex 2

// function fetchData(callback){
//     setTimeout(() => {
//         const data = [1,2,3,5,6];
//         callback(data);
//     }, 2000);
// }

// function processData(data){
//     console.log(data.map((item) => item * 2));
    
// }
// fetchData(processData);



// callback Hell

// promise is used to solve callback hell problems
// async/await is advanced vesrion of promise


// getData( (error, data) => {
//     if(error){console.log();
//     }else{
//         processData(data, (error, processData) => {

//             if(error){
//                 console.log(error);
                
//             }
//             else{
//                 saveData(processData, (error) => {
//                     if(error)
//                 })
//             }
//         })
//     }
// })



//-------------------------Promises--------------------------
// Steps of promises

// Pending -> Starting stage
// Fulfilled -> When is promise resolved
// Rejected -> When promise is rejected

const channel = new Promise((resolve, reject) =>{
    const isError = true;
    
    if(isError){
        reject("Something went wrong");
    }
    else{
        resolve("Problem resolved");
    }
})

console.log(channel);

// how to handle resove and reject

channel.then((data) => {
    console.log(data);
    
}).catch((value) => {
    console.log(value);
    
});

// Spread operator

// const arr = [1,2,3];
// console.log(arr);
// const newArr = [...arr,4,5];
// console.log(newArr);


//-----------how to use promises--------------
function logGet(){
    console.log("get");
    
}
logGet();

function logSet(){
    setTimeout(() => {
    console.log("set");
    }, 2000);
    
}

const promise = new Promise((reslove, reject) => {
    logSet();
});

promise.then(() => {
    logReadyAndGo();
}).catch(() =>{
    console.log("this is error");
    
})


logSet(logReadyAndGo);

function logReadyAndGo(){
    console.log("ready");
    console.log("go");
}

// ------------ multiple promises--------------


// const fetchData = new Promise((resolve, reject) => {
//     //resolve([1,2,3,4,5]);
//     reject(new Error("I am error"));
// });

// fetchData.then((data) =>{
//     return data.map((value) => value * 2);
// }).then((data) =>{
//     console.log(data);
    
// }).catch((error) =>{
//     console.log(error);
    
// }).finally(() => {
//     console.log("I will trigger always");
    
// });


//=====================Multiple promises  +  Chaining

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

// const promise4 = Promise.race([p1, p3]);
// promise.then((data) => {
//     console.log(data);
    
// }).catch((error) => console.log(error));















