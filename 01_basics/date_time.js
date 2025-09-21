let myDate = new Date()
console.log(myDate)
console.log(myDate.toString())
// console.log(myDate.toDateString())

// console.log(myDate.toTimeString())
// console.log(myDate.toLocaleString())
// console.log(myDate.toUTCString())
// console.log(myDate.toISOString())
// console.log(myDate.toDateString())
// console.log(myDate.toTimeString())
console.log(myDate.toLocaleDateString())

console.log(myDate.toDateString())
console.log(myDate.toTimeString())
console.log(myDate.toDateString())
console.log(typeof myDate)

let myNewDate = new Date(2021, 2, 1 )// month is 0 based
console.log(myNewDate)
console.log(myNewDate.toDateString())

let myTimeStamps = Date.now()
// console.log(myTimeStamps)
// console.log(myNewDate.getTime())

console.log(Math.floor(Date.now() / 1000))

let newDate = new Date()
console.log(newDate.getFullYear())
console.log(newDate.getMonth()+1) // month is 0 based
console.log(newDate.getDate()) // day
console.log(newDate.getDay()) // day of the week
console.log(newDate.getHours())
console.log(newDate.getMinutes())
console.log(newDate.getSeconds())
console.log(newDate.getMilliseconds())
console.log(newDate.getTime())
console.log(newDate.getTimezoneOffset())

newDate.toLocaleDateString('default', { 
    month: 'long',
    weekday: 'long',
    day: 'numeric'
})  
