function happyBirthday() {
console.log("Happy Birthday to me!");
console.log("Happy birthday to you dear!");
console.log('Happy Birthday to our ${username}!');
console.log("Happy Birthday to you Toyosi!");
console.log("you are ${age} years old!");
}

happyBirthday();

console.error('This is an error');
console.warn('This is a warning');

var name = "Olanrewaju";
let firstName = "Jonah";
console.log( typeof firstName);
firstName = "Pascal";
const PI = 3.14;

console.log(firstName);

let age = 27;
console.log(typeof age);

let isabove18 = true
let hello = undefined;
console.log(hello === null);

let lastName = "Mikel";

console.log(typeof lastName);

let middleName = "Israel";
let centerName = "whatever";

console.log(middleName+"   "+centerName);

let num1 = 10;
let num2 = 12;

console.log(num1 + num2);

let num3 = 3;
num3 /=10;
console.log(num3);

// \* - escape character

console.log("this is my story we are \\viking\\ ");


// string functions
 
let shortText = "Be my love story because i love you so much";
console.log(shortText.toLowerCase());
console.log(shortText.includes("love"));
console.log(shortText.indexOf("love"));
console.log(shortText.replace("love", "much"));
console.log(shortText.split(" "));
console.log(shortText.trim());

// maths function

console.log(Math.round(1.5));
console.log(Math.floor(1));
console.log(Math.ceil(1.2));
console.log(Math.min(1,2,3));
console.log(Math.max(1,2,3,4));
console.log(Math.pow(2, 3));
console.log(Math.sqrt(10));
console.log(Math.abs(-17));
console.log(Math.sign(-17))
console.log(Math.PI);
console.log(Math.E);
console.log(Math.random(1,2,3,4,5,6,7,8,9,10));

// array function

let Cars= ["Benz", "Aonda", "volvo","mercedes"];
Cars.sort().reverse();

Cars.push("mercedes");
Cars.pop();
Cars.unshift("corolla");
Cars.shift();
console.log(Cars[0]);
console.log(Cars[1]);
console.log(Cars[2]);
console.log(Cars[3]);

//length of array
let numofCars = Cars.length;
console.log(numofCars);

let Index = Cars.indexOf("corolla");
console.log(Index);

//loop

for(let i = 1; i < Cars.length; i+=2){
    console.log(Cars[i]);//

}


//loop reserve
for(let i = Cars.length -1; i > 0; i--){
    console.log(Cars[i]);//

}
//loop shortcut
for(let Car of Cars){
    console.log(Cars);

}






let laptops=[];
laptops[0] = "Dell";
laptops[1] = "Hp";
laptops[2] = "Microsoft";

let Vehicle = new Array("volvo", "Benz", "Honda");

//array to string
let fruits=["Banana","Mango", "Pawpaw", "Pineapple"];
document.getElementById("demo").innerHTML=fruits.toString();

//access the full array
let juices=["Banana","Mango", "Pawpaw", "Pineapple"];
document.getElementById("demo").innerHTML=juices;
      
         

      

//function

function happyBirthday(){
console.log("Happy Birthday to me!");
console.log("Happy birthday to you dear");
console.log("Happy Birthday to our last born");
console.log("Happy Birthday to you Toyosi");
}

happyBirthday();
happyBirthday();
happyBirthday();