let num = 13

//Print multiplication table of num using for loop

for(let i = 1; i <= 10; i++){
    console.log(num * i);
}

console.log("End of for loop");

// For each loop
//=======================For each loop======================

let arrNames = ['Mike','Ronny','Julie','Vibha','Pankaj','Preeti']

//Option 1 using for each method
console.log('With for each loop');
for ( let name of arrNames ) {
    console.log(name);
}

//Option 2 without for each loop
console.log('Without for each loop');
for(let i = 0; i < arrNames.length; i++){
    console.log(arrNames[i]);
}

//Option 3 using foreach method of array
console.log('With forEach method of array');
arrNames.forEach(name =>
    console.log(name)
);

