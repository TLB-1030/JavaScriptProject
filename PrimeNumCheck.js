

let num = 29; //prime number to check
    //out put should be 29 is prime or 29 is not prime

    //A prime number is a whole number greater than 1 that can 
    // only be divided evenly by 1 and itself.
    //a prime number has exactly 2 positive factors.
let count = 0;

for(let i = 2; i <= num - 1; i ++){
    if(num % i === 0){
        count ++;
        break;
    }
}

//1st example
//if(count > 0){
//    console.log(num + " is not a prime number");
//} else {
//    console.log(num + " is a prime number");
//}

//2nd example
if(num === 1){
    console.log("1 is neither prime nor composite number");
} else if (count > 0){
    console.log(num + " is not a prime number");
} else {
    console.log(num + " is a prime number");
}
