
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