

//function definition with no parameters

function helloWorld(){
    console.log("Hello, World ....!");
}

//function definition with parameters

function greet(name){
    console.log("Hello, " + name);
}

//function to greet with good morning or good evening based on current time



//function call

helloWorld();
greet("John");


//function to add 2 numbers as parameters

function add(a,b){
    console.log(a + b);
}

helloWorld();
greet("John");
add(5,10);

//function to check if number is even or odd and return the result

function checkEvenOdd(num){
    if(num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

let result = checkEvenOdd(5);
console.log(result);