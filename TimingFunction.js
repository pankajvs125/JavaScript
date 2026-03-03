//!setTimeout
//? It will give output after some time based on how much time mentioned

// setTimeout(()=>{
//     console.log("Executes after 2 seconds")
// },2000);

//?  we use clearTimeout to stop setTimeout.
// let time=setTimeout(()=>{
//     console.log("Hi");
// },2000)

// clearTimeout(time)



//!setInterval
//? It will give output for min/sec based on how much time mentioned

// setInterval(()=>{
//     console.log("execute for every 2 sec");
// },2000)

//?  we use clearInterval to stop setInterval.

// let count=1
// let timer=setInterval(()=>{
//     count++
//     console.log("Hello");
//     if (count==11){
//         clearInterval(timer)
//     }
// },1000)



let str="Hello"
let i=0
let timer=setInterval(()=>{
    console.log(str[i]);
    i++;
    if (i>=str.length){
        clearInterval(timer)
    }
},2000)