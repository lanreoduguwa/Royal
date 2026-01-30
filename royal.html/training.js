function Populardestination(){
    console.log('Doha,Qatar');

}
Populardestination();

//parameters and argument


function destination(Service){
    console.log(Service);
}
destination('Hajj');

function start(username,age,birthdaygift){
console.log(`Hello ${username}! You are ${age} years old.`);
console.log(`pls be serious this year and your ${birthdaygift} this year is ready`)
}

start("Michael", 21,'birthday gift');
start("Tunde", 22 ,'birthday gift');
start("Israel", 34, 'birthday gift');

//function add

function add(x, y){
    let result = x+y;
    return result

}
 let answer = add(5, 3);
 console.log(answer);

 //shortcut
// function add(x, y);
// return x + y;

 //console.log(add(5, 3));//

 // substraction

 function substract(x, y){
      let result = x-y;
      return x-y

 }
  console.log(substract(6, 3));
  //multiplication
  function multiplication(x, y){
    let result = x*y
    return x*y
  }
  console.log(multiplication(24, 25));

  //division
  function divide(x, y){
    let result = x/y
    return x/y  
  }
  console.log(divide(4, 2));

//even

//function isEven(number){
  //  if(number % 2 === 0){
      //  return true;
   // }
 // else{
       // return false;
   // }
//}
//console.log(isEven(11));

//shortcut
function isEven(number){
    return number % 2 === 0 ? true : false;
}
console.log(isEven(10));

function isvalidEmail(email){
    if(email.includes("@")){
        return true;
    }
    else{
        return false;
    }
}
console.log(isvalidEmail("olanrewajuoduguwa@gmail.com"));

let s = 'Technology, Computer, IT, Tech';
console.log(s.split(','));


let p = 'Beautiful';
console.log(p.split(''));

//objects

const person ={
    firstName : 'John',
    lastName : 'Oduguwa',
    age : 24,
    Hobbies :['music', 'football', 'reading'],
    address: {
        Street:'8 wemimo st',
        City:'Lagos',
        lga:'Shomolu'

    }
}
  const {firstName, lastName, age,Hobbies,address:{street,city,lga}} = person
  console.log(lga);


  person.email='lanreoduguwa.gmail.com';
  console.log(person);


  //Arrays of object
  const todos = [
    {
        id:1,
        text: 'take out trash',
        iscompleted:true,


    },
      {
        id:2,
        text: 'meeting with boss',
        iscompleted:true,


    },
      {
        id:3,
        text: 'dentist checkup',
        iscompleted:false,
   
        

    }
  ]
console.log(todos[0].text);

const todosJSON = JSON.stringify(todos);
console.log(todosJSON);

//filtered arrays
const Bike = [
    {Name:'okada', price: 100},
    {Name:'Vonzo', price: 50},
    {Name:'Bajaj', price:25},
    {Name:'Hondo', price: 30},
]
for(let Bikes of Bike){
    console.log(Bike);

}
//find
const foundBike = Bike.find((Bike) => {
    return Bike.Name ==='Hondo'
}

)
//foreach
Bike.forEach(Bike => {
    console.log(Bike.price);
    
});

console.log(foundBike);
//reduce
const Total  = Bike.reduce((currentTotal, Bike) => {
    return Bike.price + currentTotal
},0)
console.log(Total);
//map
const BikeName = Bike.map ((Bike) =>{
    return Bike.Name
}

)

console.log(BikeName);
//filtered
const filteredBike = Bike.filter ((Bike) => {
    return Bike.price <=50  
}
)
    console.log(filteredBike)


console.log(Bike);
//conditional

const x = 20;

if (x === 10) {
    console.log('x is 10');
} else if(x > 10){
    console.log('x is greater than 10')
}

else {
    console.log('x is less than 10');
}

//ternary operator
const y = 11;
const color = y > 10 ? 'blue' : 'yellow';
console.log(color);

switch(color){
    case 'blue':
  console.log('color is blue');
      break;
     case 'yellow':
     console.log('color is yellow');
     break;
     default:
     console.log('color is not blue or yellow');
     break;

}
//function arrow
const addnum = (num1 = 2, num2=1)=> num1 + num2;
    
console.log(addnum(10, 10));
//object construcctors function
//function Person(firstName,lastName,dob){
   // this.firstName = firstName;
   // this.lastName = lastName;
   // this.dob = new Date(dob);
    //function method
   // this.getBirthYear = function(){//
       // return this.dob.getFullYear();//
    
  //  this.getfullName = function(){
       // return `${this.firstName} ${this.lastName};`//
   /// }//
   // Person.prototype.getBirthYear = function(){
        //return this.dob.getFullYear()
//}//
//Person.prototype.getfullName = function(){
   // return `${this.firstName} ${this.lastName};`//
//}//

class Person {
    constructor(firstName,lastName,dob){
       this.firstName = firstName;
       this.lastName = lastName;
       this.dob =new Date(dob);
    }
    getBirthYear(){
        return this.dob.getFullYear();
    }
    getfullName(){
        return `${this,firstName} ${this.lastName}`;
    }
}
      
     
    

const person1 = new Person ('Moses', 'Adegun', '01-06-2010');
const person2 = new Person ('Israel', 'Adegun', '11-11-2000');
console.log(person1);
console.log(person2.getBirthYear());
console.log(person2.getfullName());

//add style to ur css
const styles = `padding:10px; background-color:white; text-align:Center`;
console.log('%Hello world', styles);

