//1.Mapped Function 
// let object1 = [
//   {
//     id: 1,
//     name: "Pooja",
//     details:{
//   marks:[100,90,99],
//   subjects:["Science","Hindi","Computer"]
//     }
  
//   },
//   {
//     id: 2,
//     name: "Arti",
//    details:{
//   marks:[100,90,99],
//   subjects:["Science","Hindi","Computer"]
//     }
//   },
//   {
//     id: 3,
//     name: "Kajal",
//     details:{
//   marks:[100,90,99],
//   subjects:["Science","Hindi","Computer"]
//     }
//   },
// ];
// let id = object1.map((person) => {
//   console.log(person.id);
//   console.log(person.name);
//   console.log(person.details.marks);
// });
//2.Splice || slice || split
// splice
// let nums=[100,90,89,97]
// let numsnew=nums.splice(0,3,99,98);//deleted 0 to 3 index arr and return 99 also add after delete
// console.log(numsnew);
// console.log(nums);
//splice
// let a=[12,13,14,17,18,19]
// let b=a.slice(0,4);
// console.log(b);
// console.log(a);
//split
// let text="hello world";
// let arr=["world","hello"]
// let newtext=text.split(' ');//using convert string into array
// let newtext1=arr.join(' ');//convert array into string
// console.log(newtext);
// console.log(newtext1);
// //map using iterative calculations
// let nums=[1,2,3,4];
// let mapped=nums.map(id=>{
//     let pro=(id*2);
//     return pro
    
     
// })
// console.log(mapped);
//3.Find
// let arr=[1,2,3,4,5,8,9];
// let arr1=arr.find(id=>id<=4);//first element less than or equal 4 ans=1
// let arr2=arr.findIndex(id=>id<=4);//return index less than equal 4 ans=0(index) not ans=1
// let arr3=arr.findLast(id=>id<4);//return last element less than 4 i.e 3 not 1
// let arr4=arr.findLastIndex(id=>id<4);//return index less than 4 last element index
// console.log(arr1);
// console.log(arr2);
// console.log(arr3);
// console.log(arr4);
// let a=[1,2,3,4,5]
// let b=a.map(i=>{
//     let numss= i<4;
//     return numss
// });
// console.log(b);//give  boolean methods
//4.Filter
// let arr=[24,78,99,12,100];
// let lessnum=arr.filter(i=>i>50);
//     console.log(lessnum);
// 5.filter with map
// let students = [
//   { name: "Pooja", marks: 95 },
//   { name: "Arti", marks: 90 },
//   { name: "Kajal", marks: 80 },
// ];

// let topStudents = students
//   .filter(student => student.marks >= 90)
//   .map(student => student.name);

// console.log(topStudents);
    // -------functions in js---------------------
// 1.normal function
// function app(){
//     console.log("hello world!!");
    
// }
// app();
// 2.Named function
// const app=function(){
//     console.log("hello world!");
    
// }
// app();
// // 3.Arrow function
// const app=(a,b)=>
//     a*b;
//     console.log("callback function")

// console.log(app(12,12));
//4.anonymous fun
//   console.log("hello");
// const app=function(){
//     console.log("hello");
    
// }
// setTimeout(()=>{
  
//     app();
    
// },2000)
//5.aysnc function
// async function api(params) {
//     try {
//         let objects=[{name:"pooja",id:1},{name:"arti",id:2},{name:"jyoti",id:3}];
//         let allobejcts=objects.map((stu)=>stu.name)
//          const response=await allobejcts;
   
//     return response

    
//     } catch (error) {
//         console.log(error);
        
//     }

   
// }
// api().then(response=>console.log(response));

//Reduce method
let arr=[1,2,3,4,5,6,7,8,9,10]
let redArr=arr.map((a)=>{
    return redArr;
})
console.log(redArr);




