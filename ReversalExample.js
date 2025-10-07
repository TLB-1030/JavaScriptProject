let str1 = "Clean World Green World";
let rev = " ";

//option 1 using for loop

for(let i = str1.length - 1; i >= 0; i -- ){
    rev = rev + str1[i];
}

console.log("Reversed string is " + rev);

//option 2 using while loop

let j = str1.length - 1;
rev = " ";

while(j >= 0){
    rev = rev + str1[j];
    j--
}

console.log("Reversed string is " + rev);

//option 3 using inbuilt function

rev ="";
rev = str1.split("").reverse().join("");
console.log("Reversed string is " + rev);