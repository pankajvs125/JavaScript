//! push(value)
//? add value at last index position

// let arr=[12,34,5,56,24]
// arr.push(200);
// console.log(arr);

//!unshift(value)
//? add value at 0th index position

// let arr1=[12,23,34,23,1]
// arr1.unshift(500)
// console.log(arr1);

//! pop()
//? remove the last index position value

// let arr2=[12,432,32,23,23,254]
// arr2.pop()
// console.log(arr2);

//! shift()
//? remove the 0th index position value
// let arr3=[12,232,4,323,232,32]
// arr3.shift();
// console.log(arr3);

//! slice(start_position,end_position+1)
//?To extarct the multiple values
// let val=[1,23,4,4,53,4,34,2,323,55]
// val.slice(1,5);
// console.log(val.slice(1,5));

//!concat()
//? merging the 2 arrays
// let a=[1,2,3]
// let b=[4,5,6]
// console.log(a.concat(b));    //[1,2,3,4,5,6]

//!reverse()
//? Reversing the data given inside Array
// let a1=[1,2,3]
// console.log(a1.reverse()) //[3,2,1]

//! forEach
//? defination----> for itarating we use forEach

// let arr=[1,2,3,4]
// for(i=0;i<arr.length;i++){
//     console.log(arr[i]);
// }
 //? Using method
//  let arr1=[1,2,3,4,4]
// arr1.forEach((num)=>console.log(num))  //1 2 3 4 4

//! map
//? we can do some operation.
// val=[1,2,3,4,5]
// console.log(val.map((num=>num*3)));   //[3,6,9,12,15]

//! filter
//? giving some condition
// let arr=[1,2,3,4,5,6,7]
// console.log(arr.filter((num=>num>3)));

//! reduce
//? it reduces to one value
// let arr=[1,2,3,4,5,6]
// console.log(arr.reduce((sum,val)=>sum+val,0)); //21 (it is sum off all the value)


let st="hello"
let count={}
st.split('').forEach(char=>{count[char]=(count[char]||0)+1})
console.log(st);