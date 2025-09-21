// Primitive data type

// 1. Number  call by value all primitive data type
 // 2. String
// 3. Boolean
// 4. BigInt
// 5. Symbol
// 6. Null
// 7. Undefined

// Non-primitive data type
// 1. Object
// Reference(Non-primitive) data type
//Array
//Object
//Function
//Date
//RegExp
//Map and Set
//WeakMap and WeakSet
//JSON


const score = 33
const scoreValue = 100.3

const isLoggedIN = false
const outSideTemp = null
let userName;


const id = Symbol('123')
const id2 = Symbol('123')

console.log(id === id2)

const bigNumber = BigInt(1234567890123456789012345678901234567890)
//console.log(bigNumber)  


//Reference data type
const person = {
    name: 'John',
    age: 33
}   

const heros = ["shaktiman", "superman", "batman"]
let myObj = {
    name: "himashu"


}

const myFunction = function(){
    console.log("Hello");

}

console.log(typeof myFunction)



//*************************************************** */



// Stack (primitive data type) ?? Heap (non-primitive data type)   

let myNmae = "HimanshuYadav"

let anotherName = myNmae
anotherName = "Yadav"
console.log(anotherName);
console.log(myNmae)

let userOne = {
    email: "hmahsu",
    upi: "user@ybl"

}

let userTwo = userOne
userTwo.email = "user#"


console.log(userOne.email)















