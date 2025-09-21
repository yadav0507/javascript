const { use, useCallback } = require("react");


// const length = 900;
// function calculateArea(length = 0, breadth = 1){
//     console.log(length, breadth);
//     const lengthValue = length;
//     const breadthValue = breadth;
//     const area = length* breadth;

//     return area;
// }
// const area1 = calculateArea(2,3);
// console.log(area1);

// Deafult parameter

const area2 = calculateArea();// no para
console.log(area2);

// Variable scope

console.log(lengthValue);


// Anonymous function
//mostly used in callback funciton


const login = function(username, passward){
    console.log("Username", username);
}
login("Himanshu");


//callback fucntion

function printMessage(message, callback){
    console.log(message);
    callback();
}
function sayGoodBye(){
    console.log("Good bye");
}
printMessage("hello", sayGoodBye);

printMessage("anonymous", function(){
    console.log("this is from anonymous function");
})

//            -----------------IIFE---------------
//    (Immediately invoked function expression)

(function autoCall(){
    console.log("Auto call fucntion");
    
})();

//          Arrow Funciton

const calculateArea = (length, breadth) => length * breadth;
const area = calculateArea(21,12);
console.log("Area ", area);


const arrowFunction = () => {
    console.log();
    
}

// preatice

// print 15 16 17 table using function

const generateTable = (tableNumber) => {
    
for(let i = 1; i <= 10; i++){
    console.log(`${tableNumber} X ${i} = ${i * tableNumber} `);
}
}
const table = parseInt(prompt("Enter table number"));
generateTable(table);


// Q2

const calculateAreaOfCircle = (radius) => {
    return Math.PI * radius * radius;
}
console.log(`Area of Circle`, calculateAreaOfCircle(12));


const calculateSquare = (callback, radius) => {
    const areaOfCircle = callback(radius);
    return areaOfCircle * areaOfCircle;
}
const result = calculateSquare(calculateAreaOfCircle, 8);
console.log(result);





