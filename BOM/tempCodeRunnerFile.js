
console.time("Function timing");
new Array(5000).forEach((_, i) => {
    console.log(i);
    
});
console.timeEnd("Function timing");