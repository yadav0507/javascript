// setTime sout

// const message = () =>{
//     console.log("Run after some time ");
    
// };
// // const timeOut  = setTimeout(message, 2000);
// // clearTimeout(timeOut);

// const interval = setInterval(message, 500);
// setTimeout(() => {
//     clearInterval(interval);
// }, 5000);

//confirm method

//alert("Hello ");

// const inputValue = prompt("Enter any input");
// console.log(alert(inputValue));

// const isConfirm = confirm("Are you a developer");
// console.log(isConfirm);

//console.log(location.href);

// const users = {
//     name: "Himanshu Yadav",
//     Occupation: "Student",
//     Age: 22,
// };

// const colors = ["Red", "Green", "Blue"];
// console.table(colors);


console.time("Function timing");
new Array(5000).forEach((_, i) => {
    console.log(i);
    
});
console.timeEnd("Function timing");





