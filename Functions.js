//? 1.NAMED FUNCTION
/* 1)Non-Parameterized
   2)Parameterize  */

//!    Non-Parameterized function

// function greeting(){
//     return "Hello everyone";
// }
// console.log(greeting());



//!    Parameterized function

// function greet(UserName){
//     return `HEllO  ${UserName}`;
// }
// console.log(greet("Ayush"));


//! 2.FUNCTION EXPRESSION          (Here we have function name and storing a function in variable and calling a variable name)

// let sum=function sumOfNumber(a,b){
//     return a+b;
// }
// console.log(sum(3,9));


//! 3.ANONYMOUS FUNCTION      (Here we don't have any function name  but we are storing a function in one variable and we are calling variable name)

// let product=function(x,y){
//     return x*y;
// }
// console.log(product(3,5));


//! 4.ARROW FUNCTION      (Here we don't use function keyword and storing
\
)

// let sum=(x,y)=> x-y;               //Implicit return

// let sumOfNumber=(a,b)=>{           //Explicit return
//     return a+b
// }
// console.log(sum(10,5));
// console.log(sumOfNumber(9,3));

//!  5.IIFE  (Immediately invoked(calling) function expression)
//Only function we have to use console.log

// (function(){
//     console.log("HELLO ALL");
// })();

// (function(){
//     console.log("Good Morning");
// })()


//!  6.Arguments Object   (Array-like object representing all passed arguments) and (not present for arrow functions)

// function printNum(){
//     console.log(arguments);
// }
// printNum(1,2,3,4,5,6,7,8,9)

//?  Sum of array
/*
function sumOfNumber(){
    let sum=0;
    for(let i=0;i<arguments.length;i++){
        sum+=arguments[i];
    }
    return sum;
}
console.log(sumOfNumber(1,2,3,4,5));
*/

//!  7. HigherOrder Function and CallBack Function
//? Definition (HigherOrder Function)--->A function that takes another function as an argument.
//? Definition (CallBack Function)------>A function that is passed to another function as an argument.  
/*
function callBack(){
    console.log("Hello ALL");
}

function higerOrder(callBack){
    callBack()
}higerOrder(callBack)
*/


//! Nested Functions 
//? Innter function can access the variable of outer function
//? 

// function outer(){
//     let x=100;
//     function inner(){
//         console.log(x);
//     }
//     inner()
// }
// outer()

//! Closure    
//? definotion--->   (inner function will remember the variable of outer function even after the execution of outer function is completed )

//  function outer(){
//      let num=200;
//      return function inner(){
//          num++;
//          console.log(num);
//      }
//  }
//  let counter=outer()

// counter() //2
// counter() //3


//!  Generator Function()
//?  difinition---> (pause and execute the function)

// function* generator(){
//     yield 1;
//     yield 2;
//     yield 3;
// }
// gen=generator()
// console.log(gen.next().value);   // value is 1, done false
// console.log(gen.next().value);   // value is 2, done false
// console.log(gen.next().value);   // value is 3, done false
// console.log(gen.next().value);   // value is undefined, done true


//!  JS Currying
//? definition  (a function with multiple parameters is converted to a series of functions with 1 parameter each)

//?Function without currying

// function num(a,b,c){
//     return a+b+c;
// }
// console.log(num(1,2,3));

//?Function With Currying

function numbers(a){
    return function(b){
        return function(c){
            return a+b+c;
        }
    }
}
console.log(numbers(a)(b)(c));

