
// Objects
// two ways for creating objects
// const student = {};
// const student = new Object();


// Why use objects
// To minimize use of multiple variables



const student = {
    roll: "001",
    class : "IT",
    Name: "himanshu",
    lastName: "Yadav",
};

const roll = student["roll"];
console.log(student.roll);

console.log(student.Name,student.lastName);
const fullName = student.Name + " " + student.lastName;
console.log(fullName);
console.log(typeof(student));

// hOW TO CREATE AND UPDATE VALUES OF IBJECTS

// objects are mutable
// constant are immutable

// update
student.roll = "90";

student.wieght = "50kg";
weight = "90kg";
console.log(student);


const addharCardDate = {
    firstName: "Himanshu",
    lastName: "Yadav",
    adhaarNo: 1234567890,
    address: {village: "xyz", district: "Ranchi", state: "Jharkhand"},
    normalArray: ["23", 90],

    getFullName : function()  {
        // this === adharCardData
        return this.firstName + "" + this.lastName;
    },
};

// const village = addharCardDate.address.village;
// console.log(addharCardDate.getFullName());

//        --------- Construction fucntion-------------
// it Start with capital latter for best practice

function Person(firstName, lastName, age){
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;

    this.getFullName = function(){
        return this.firstName + "" + this.lastName;
    }
}
// when we create objects useing constructon fucniton then we need to use new keyword

const person1 = new Person("Him", "yadav", 23);
console.log(person1.getFullName);


// how to duplicate objects

// const obj1 = {title: "obj1"};
// const obj2 = obj1;

// obj2.title = obj2;

// console.log("obj1", obj1);
// console.log("obj2", obj2);

//---------------Spread operator .. deep clone

const obj1 = {title: "obj1"};
const obj2 = {obj1};
obj2.title = "obj2";
console.log("obj1", obj1);;
console.log("obj2", obj2);


//----------------------loop

const student = {
    roll : 61,
    name : "Himanshu",
    Last: "Yadav",
    class: "IT",
};
// for in loop
// for(let key in student){
//     console.log(key);
// }
console.log(Object.entries(student));


for(let studentValue of Object.entries(student)){
    console.log(studentValue);
    
}


// Q1

const smapleData = {
    upvote: 13,
    downVote: 0,
};

const getVoteData = (data) => {
    return data.upvote - data.downvote;

}
console.log(getVoteData(smapleData));

//Q2

const earnings = 50000;

const percentage = (amout, percentage) => {
    return (amount * percentage) * 100;
}

console.log(percentage(earnings, 50));

const fiftyThirtyTwenty = (amount) => {
    return {
        Needs: percentage(earnings, 50),
        Wants: percentage(earnings, 30),
        Savings: percentage(earnings, 20),
    };

};
console.log(fiftyThirtyTwenty(earnings));


// Q3

const data = {
    name: "Paris",
    Population: "2,140,526",
    continent: "Europe",
};


const data1 = {
    name: "Paris",
    Population: "2,140,526",
    continent: "Europe",
};

const cityFact = (cityData) => {
    return `${cityData.name} has a ${cityData.population} and is situated in ${cityData.continent}`;


};

console.log(cityFacts(data1));



