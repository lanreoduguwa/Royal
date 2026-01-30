console.log(`Welcome to Royaldelightgtravels`);


let firstName = `Michael`;
let lastName = `Oduguwa`;

//let age = 30;//
//age= 32;//
 //console.log(firstName, lastName, age);//

 //strings

 const middleName = 'Sara';
const output = middleName;
 

console.log(output, typeof output);
//template literal string

let x;

const name = 'John';
const age = 32;

x = `hello my name is ${name} and I am ${age} years old`;

const s = `                 hello world`;
x= s.substring(0,   4);
x = s.trim();

console.log(x);

let Y;

const mystring = 'developer';

Y = mystring.charAt(0).toUpperCase() + mystring.substring(1);
console.log(Y);

let d;
d = new Date();


d = new Date(`07-10-2022 12:30:0`);
d = d.getTime();

d = new Date(1657452600000);

console.log(d);

let A;

let B = new Date();

A = B.toString();
A = B.getTime();
A = B.valueOf();
A = B.getFullYear();
A = B.getMonth();
A = B.getDate();

A = Intl.DateTimeFormat('en-us').format(d);

A = Intl.DateTimeFormat('en-GB').format(d);

A = Intl.DateTimeFormat('default', {month: `long`}).format(d);

console.log(A);


//Destructuring and naming

const fruits = ['apple', 'pawpaw', 'banana', 'red apple'];
fruits.push('watermelon');
const [first, ...rest]= fruits;



console.log(first, rest);
