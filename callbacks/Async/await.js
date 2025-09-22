
/////////////////////////////////////////////////////////////
// IN promise

// const channelName = new Promise((resolve, reject) => {
//     const isError = true;
//     if(isError){
//         reject("Something went wrong");
//     }else{
//         resolve("Do good");
//     }
// });


// channelName.then((channel) => {
//     console.log("Old promise");
    
// }).catch((error) => {
//     console.log("Old promise");
    
// })

///////// IN Async

// const channelNameAsync = async () => {
//     return "Do coidng";
// }
// channelNameAsync().then((data) => {
//     console.log("Async");
    
// }).catch((error) => {
//     console.log("Async");
//     console.log(error);
    
// });


// const fetchData = new Promise((resolve, reject) => {
//     const error = false;

//     if(error){
//         reject("Soem Error");
//     }
//     setTimeout(() => {
//         const data = [1,2,3,4,5];
//         resolve(data);
//     }, 3000);
// });

// fetchData.then((data) => {
//     console.log(data);
    
// }).catch((error) => {
//     console.log(error);
    
// });

/////////// Avait example

const fetchDataAsync = async () => {
    const error = false;

    if(error){
        throw "SOme errro";
    }
    return new Promise((resolve) => {
        setTimeout(() => {
        resolve([1,2,3,4,5]);
        
        }, 2000);
    });
  
};

 async function processData () {
    try{
    const data = await fetchDataAsync();
    console.log(data);
    

    }catch(error){
    console.log(error);
    
    }
 }

processData();


//Q1

fetch("https://jsonplaceholder.typicode.com/posts")
 .then((response) => response.json())
  .then((json) => console.log(json));
