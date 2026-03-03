// fetch("https://jsonplaceholder.typicode.com/users")
// .then((response)=>response.json())
// .then((data)=>console.log(data))


//! Mainly everyone use this only.
//? without async and await it will not give output.

// async function getdata(){
//     let response=await fetch("https://jsonplaceholder.typicode.com/users");
//     let data=await response.json();
//     console.log(data);
// }
// getdata()


//! Coverting JSON String  to JavaScript Object

// let jsonString='{"name":"pavan","age":25,"From":"Bengaluru"}'
// let user=JSON.parse(jsonString)
// console.log(user);
// console.log(user.age);


//! Coverting  JavaScript Object to JSON String.

// let obj={name:"Vivan",age:23,from:"Banglore"}
// let jsonStr=JSON.stringify(obj)
// console.log(jsonStr);

async function getData(){
    try{
        let response = await fetch("http://localhost:8000/user");
        let data = await response.json();
        console.log(data);

    }
    catch(err){
        console.log("sorry data not found");
    }
}
getData()