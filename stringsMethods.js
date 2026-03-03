//! 1. at() 
//?  (It will take +ve and -ve index value)
let name='Pavan';
console.log(name.at(-3)); //v

//! 2. charAT() 
//?  (It will take only +ve  index value)
let company='Oracle';
console.log(company.at(2)); 

//! 3. charCodeAt(index_position)
//? It will give output as Ascii value of charecter and we have to pass index_position .
console.log(company.charCodeAt(2));

//! 4. concat()
//? It will merge the strings

let firstName='Pavan'
let lastName='Kalyan'
fullname=firstName.concat(' ',lastName);
console.log(fullname);

//!  5. includes()        
//? It will check the charecter present in value or not.
// It will give output as true or false

let userName='Pavan Kalyan'
console.log(userName.includes('van'));

//!  6. indexOf() 
//? It will give fisrt occurance output of charecter as index position.
let area='Hebbal'
console.log(area.indexOf('b'));

//!  7. lastIndexOf()
//? It will give last occurance output of charecter as index position.
let area1='Hebbal'
console.log(area1.lastIndexOf('b'));


//!  8.slice()
//? used to extract the part of string with(+ve and -ve indexing)
let str='Javascript'
console.log(str.slice(0,4)); //jav
console.log(str.slice(-5));  //cript

//!  9.subString()
//? used to extract the part of string only with (+ve indexing)
let val='auysh is a boy';
console.log(val.substring(2,7)); //ysh i

//!  10.split()
let char='123412341234'
console.log(char.split(3));

//!  11.toUpperCase()

//!  12.toLowercase()

//!  13.trim()
//? It will remove starting space and ending space

//!  14.trimStart
//? It will remove starting space

//!  15.trimEnd
//? It will remove ending space

//!  16.startWith()
//!  17.endWith()
//!  18.repeat()

//!  19.padStart()
let num1='5'
console.log(num1.padStart(3,0)); //005

//!  20.padEnd()
let num2='5'
console.log(num2.padEnd(3,0)); //500

//!  21.replace()
//?It will replace only  in the string and it will take only 
let value='Bikes'
console.log(value.replace());

//!  22.replaceAll()
//? It will replace the value whatever we given 
let animal='Dog Dog Dog Dog';
console.log(animal.replaceAll('Dog','Lion'));

//!  23.search()

//!  24.match()
//? It will give the output array type with  index position
str='Javascript is a language'
console.log(str.match('Javascript'));

//!  25.toString()
//? The value will be converted to string
let num=100;
console.log(num.toString());