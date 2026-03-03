//! 1. Print Hello World
// let a="Hello World"
// console.log(a);

//! 2. Add two numbers
//  let a=10,b=20;
//  console.log(a+b);

//!  3.  Find the square root
// let a=prompt("Enter the number:");
// console.log(a**2); 

//!  4. Calculate area of triangle

// let height=prompt("Enter the height of triangle:");
// let base=prompt("Enter the base of the triangle:");
// console.log(area=(height*base)/2);

//!  5. Swap to variables
// let a=10;
// let b=20
// temp=a;
// a=b;
// b=temp;
// console.log(a,b);

//!   6. Solve  Quadratic equtation 
/*                                //? Math.sqrt  --------->Square root 
let root1,root2;
let a=prompt("Enter the number1: ")
let b=prompt("Enter the number2: ")
let c=prompt("Enter the number3: ")
let discriminent=b*b-4*a*c;
if (discriminent>0){
    root2=(-b+Math.sqrt(discriminent))/(2*a);
    root1=(+b+Math.sqrt(discriminent))/(2*a);
    console.log(`The roots of quadratic equation are ${root1} and ${root2}`);
    console.log(`The roots are real and ddifferent`);
}
else if(discriminent==0){
    root1=root2=-b/(2*a);
    console.log(`The roots of quadratic equation are ${root1} and ${root2}`);
    console.log(`The Roots are real and equal`);
}
else{
    console.log(`The roots of quadratic equation are ${root1} and ${root2}`);
    console.log(`The roots are complex and different`);
}
*/

//!   7.Program to convert Kilometers to Miles
// const kilometers=prompt("Enter the value: ")
// const factor=0.621371;
// const miles=kilometers*factor;
// console.log(`${kilometers} kilometers is equal to ${miles} miles.`);

//!    8. Program to convert Celcius to Fahrenheit
// const celcius=prompt("Enter the value:")
// const fahrenheit=(celcius*1.8)+32
// console.log(fahrenheit);

//!   9.Generate a random number.
// const a=Math.random();
// console.log(a);

//! 10.Program to check if the number is positive or negative or zero.
/*
const a=prompt("Enter the number:")
if(a>0){
    console.log(`The given number ${a} is Positive Number`);
}
else if(a<0){
    console.log(`The given number ${a} is Negative Number`);
}
else{
    console.log(`The given number ${a} is Zero`);
}
*/

//!   11.Program to check the given number is odd or even.

// let number=prompt("Enter the number:")
// if(number%2==0){
//     console.log("Even Number");
// }
// else{
//     console.log("Odd number");
// }

//!   12.   Program to print Graetest of 3 numbers.
/*
const a=prompt("Enter the number1:")
const b=prompt("Enter the number2:")
const c=prompt("Enter the number3:")
if(a>b && a>c){
    console.log("a is greatest");
}
else if(b>a && b>c){
    console.log("b is greatest");
}
else if(c>a && c>b){
    console.log("c is greatest");
}
else{
    console.log("Numbers are equal");
}
    */

//! 13.  Check Prime number.
/*
const num=prompt("Enter the number")
let isPrime=true

if (num<=1){
    isPrime=false
}
else{
    for(let i=2;i<num;i++){
        if(num%i==0){
            isPrime=false;
            break;
        }
    }
}
if (isPrime){
    console.log(num + " is Prime number");
}
else{
    console.log(num + " is not Prime Number"); 
}
    */

//!  14.  Print prime all numbers in Internal (Between the range).
/*
const start=prompt("Enter the number1:")
const end=prompt("Enter the number2:")

for(let num=start;num<=end;num++){
    if (num>1){
        let isPrime=true;

        for(let i=2;i<num;i++){
            if(num%i==0){
                isPrime=false;
                break;
            }
        }
        if(isPrime){
            console.log(num);
        }
    }
}
 */

//!  15. Program to find factorial of a number.
/*
const number=prompt("Enter the number:")
if (number<0){
    console.log("Number cannot be a minus value");
}
else if(number===0){
    console.log(`The factorial of ${number} is 1`);
}
else{
    let fact=1;
    for(i=1;i<=number;i++){
        fact*=i;
    }
    console.log(`factorial of ${number} is ${fact}`);
}
    */


//!  16.Program to Display the Multiplication Table
/*
const number=prompt("Enter the number:")
for(i=1;i<=10;i++){
    const result=i*number;
    console.log(`${number}*${i}=${result}`);
}
*/

//!  17. Print Fibonacci Series
/*
const number=prompt("Enter the number:")
let n1=0,n2=1,nextTerm
console.log("Fibonacci Series");

for(i=1;i<=number;i++){
    console.log(n1);
    nextTerm=n1+n2;
    n1=n2;
    n2=nextTerm
}
*/

//! 18. WAP to check Armstrong Number
/*
const number=prompt("Enter the number:")
let sum=0
let temp=number
while(temp>0){
    let remainder=temp%10;
    sum+=remainder*remainder*remainder;
    temp=parseInt(temp/10);
}
if(sum==number){
    console.log("It is Armstrong Number");
}
else{
    console.log("Not Armstrong Number");
}
*/



