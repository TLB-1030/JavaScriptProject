
//arrow function with no parameters
let printHello = () => {console.log("Hello, World!")}
//printHello();

//arrow function with one parameter
let greet = (name) => {console.log("Hello, " + name)}
//greet("enter someone name here")

//arrow function with return value
let square = (num) => {return num + num}

//call arrow function
printHello()
greet("Marcus")

//call arrow function with return value
let result = square(5)
console.log(result)