let fName = "Torres";
let lName = "Bonds";

console.log(fName);
console.log(lName);
console.log(fName + " " + lName);

let fullName = fName + " " + lName;
console.log("Full Name is " + fullName);

console.log("Length of full name is " + fullName.length);
console.log("First char in full name is " + fullName.charAt(0));
console.log("Second char in full name is " + fullName.charAt(1));
console.log("Third char in full name is " + fullName.charAt(2));

console.log("Last char in full name is " + fullName.charAt(12-1));

let strLength = fullName.length;
console.log("Last char in full name is " + fullName.charAt(strLength-1));

console.log("Full name in uppercase is " + fullName.toUpperCase());
console.log("Full name in lowercase is " + fullName.toLowerCase());