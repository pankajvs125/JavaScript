// let EmpDetails={
//     Ename:"Pavan",
//     Eid:420,
//     Eloc:"Bar",
//     Eexp:4
// }
// console.log(EmpDetails);
// console.log(EmpDetails.Ename);
// EmpDetails.Ework='piot';
// EmpDetails.Brand='oldMonk'
// console.log(EmpDetails);

//? using forEach Method
// let obj={
//     nums:[1,2,3]
// }
// obj.nums.forEach((n)=>console.log(n));

//! Object Methods

//!object.assign
//? syntax: Object.assign(target,source)
// let obj1={
//     name:'PavanKalyan'
// }
// let obj2={
//     from:"Thailand"
// }
// let obj3=Object.assign({},obj1,obj2)
// console.log(obj3);

//! took only 2 objects
//? syntax: Object.assign(target,source)

// let obj1={
//     name:'PavanKalyan'
// }
// let obj2={
//     from:"Thailand"
// }
// Object.assign(obj2,obj1)
// console.log(obj2);

//! Object.seal()  
//?only Updation is possible ,addition and deleting not possible.

// let ob1={
//     loc:"Mumbai"
// }
// Object.seal(ob1);
// ob1.loc="Bengaluru"
// console.log(ob1); //Bengaluru
// console.log(Object.isSealed());  //True

//! Freeze
//? Here updation and adding and deleteing will not work.

// let ob1={
//     loc:"Mumbai"
// }

// Object.freeze(ob1);
// ob1.loc="Bengaluru"
// ob1.age=25;
// console.log(ob1); //Bengaluru
// console.log(Object.isFrozen(ob1));  //True

//! Object.keys
//? it will give only keys inside the array
// let obj={
//     name:"PavanKalyan",
//     from:"Thailand"
// }
// console.log(Object.keys(obj));

//! Object.values
//? it will give only values inside the array
// let obj={
//     name:"PavanKalyan",
//     from:"Thailand"
// }
// console.log(Object.values(obj));

//! Object.entries
//? it will give each key:value present inside array and every array inside the array
// let obj={
//     name:"PavanKalyan",
//     from:"Thailand"
// }
// console.log(Object.entries(obj));

//! Object.fromEntries
//? the key:value present in array is converted to object.
// let obj={
//     name:"PavanKalyan",
//     from:"Thailand"
// }
// console.log(Object.fromEntries([ [ 'name', 'PavanKalyan' ], [ 'from', 'Thailand' ] ]));