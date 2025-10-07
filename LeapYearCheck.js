

//Create a function to check if a year is a leap year

function isLeapYear(year){
    if(year % 4 === 0){
        return "is a leap year";
    } else {
        return "is not a leap year";
    }
}

let result = isLeapYear(2024);
//console.log(result);
console.log(isLeapYear(2024));

//====================teachers answer====================================
let year = 2028;
function isLeapYear(year){
    if(year % 4 === 0){
        return true;
    } else {
        return false;
    }
}

let isLeap = isLeapYear(year);
console.log(year + " is a leap year?" + isLeap);