
let num = 13

console.log(num * 1);
console.log(num * 2);
console.log(num * 3);
console.log(num * 4);

let i = 1;

//Print multiplication table of num using while loop

while(i <= 10){
    console.log(num * i);
    i = i + 1;
}

console.log("End of while loop");

//print all the even numbers from 1 to 100 using while loop

let num2 = 2;
while(num2 <= 100){
    console.log(num2);
    num2 = num2 + 2;
}
console.log("End of while loop");

let num3 = 42043 //find sum of digits of num3 using while loop

//4,2,0,4,3
let sum = 0;

while(num3 > 0){
    let rem = num3 % 10;
    sum = sum + rem;
    num3 = Math.floor(num3 / 10);
}

console.log("Sum of digits is "+ sum);