

let str = "Hello World"
let vowelCount = 0;

for(let i = 0; i < str.length; i ++){
    let char = str.charAt(i).toLowerCase();
    if(char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u' ){
        console.log(char);
        vowelCount++;
    }

}

console.log("Total number of vowels: " + vowelCount);

//using switch case

vowelCount = 0; //reset count
for(let i = 0; i < str.length; i ++) {
    let char = str.charAt(i).toLowerCase();
    switch(char) {
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
            console.log(char);
            vowelCount ++;
            break;
        default:
            break;
    }
}

console.log("Total number of vowels (using switch): " + vowelCount);