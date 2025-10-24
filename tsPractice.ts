
// // // //Q 1
// // // interface User {
// // //   couseId: number;
// // //   title: string;
// // //   isPublished: boolean;
// // // }
// // // //Q 2
// // // const user: User = {
// // //   couseId: 101,
// // //   title: "Intro to TypeScript",
// // //   isPublished: false,
// // // };
// // // const newUser = (user.couseId = 101);
// // // console.log(newUser);

// // // const c1 = JSON.stringify(user);
// // // console.log(c1);
// // // console.log(JSON.parse(c1));

// // // // main.ts:9:5 - error TS2322: Type 'string' is not assignable to type 'number'.

// // // //Q 3
// // // interface Student {
// // //   id: number;
// // //   name: string;
// // //   age?: number;
// // // }
// // // const student: Student[] = [
// // //   {
// // //     id: 1,
// // //     name: "Pooja",
// // //     age: 20,
// // //   },
// // //   {
// // //     id: 2,
// // //     name: "Arti",
// // //   },
// // // ];

// // // console.log(student[0], student[1]);
// // // //Q4
// // // interface Author {
// // //   firstName: string;
// // //   lastName: string;
// // // }
// // // //Q4 or Q5
// // // interface Book {
// // //   title: string;
// // //   Author: Author;
// // // }
// // // const bookDetail: Book = {
// // //   title: "C++",
// // //   Author: { firstName: "John", lastName: "Doe" },
// // // };
// // // console.log(bookDetail);
// // // //Q6 Q7
// // // interface Address {
// // //   street: string;
// // //   city: string;
// // //   zip: number; //if assign string then error:main.ts:15:57 - error TS2322: Type 'string' is not assignable to type 'number'.

// // //   //     address:{street:"YamunaGali",city:"YamunaNagar",zip:"1234"}
// // //   //                                                            ~~~

// // //   //   main.ts:4:3
// // // }
// // // interface Person {
// // //   id: number;
// // //   name: string;
// // //   address: Address;
// // // }
// // // const person: Person[] = [
// // //   {
// // //     id: 1,
// // //     name: "Pooja",
// // //     address: { street: "YamunaGali", city: "YamunaNagar", zip: "1234" },
// // //   },
// // //   {
// // //     id: 2,
// // //     name: "Arti",
// // //     address: { street: "GangaNagar", city: "Haridwar", zip: "1234" },
// // //   },
// // // ];
// // // console.log(person[0], person[1]);
// // // //Q8 Q9
// // // interface Member {
// // //   members: string[];
// // // }
// // // interface Team {
// // //   teamName: string;
// // //   Member: string[];
// // // }
// // // const teamDetail: Team[] = [
// // //   {
// // //     teamName: "Developers",
// // //     Member: ["Alice", "Bob", "Charlie"],
// // //   },
// // //   {
// // //     teamName: "Designers",
// // //     Member: ["Eve", "Mallory"],
// // //   },
// // // ];
// // // const member = teamDetail.map((team) => {
// // //   return team.Member;
// // // });
// // // console.log(member);
// // // //Q10 Q11(doubt)
// // // interface Items {
// // //   productId: number;
// // //   quantity: number;
// // // }
// // // interface Order {
// // //   orderId: string;
// // //   Items: Items[];
// // // }
// // // const orderDetail: Order = {
// // //   orderId: "A1",
// // //   Items: [
// // //     { productId: 1, quantity: 10 },
// // //     { productId: 2, quantity: "20" },
// // //   ],
// // //   //Error:main.ts:11:51 - error TS2322: Type 'string' is not assignable to type 'number'.

// // //   //    Items:[{productId:1,quantity:10},{productId:2,quantity:"20"}]
// // // };
// // // console.log(orderDetail.Items[1]);
// // // // Q12 Q13
// // // interface Employee {
// // //   id: string;
// // //   name: string;
// // //   skill: string[];
// // // }
// // // interface Department {
// // //   deptName: string;
// // //   Employee: Employee[];
// // // }
// // // interface Company {
// // //   company: string;
// // //   Department: Department[];
// // // }
// // // const companyDetail: Company[] = [
// // //   {
// // //     company: "TechCorp",
// // //     Department: [
// // //       {
// // //         deptName: "Eng",
// // //         Employee: [
// // //           { id: "1", name: "Alice", skill: ["Ts", "Js"] },
// // //           { id: "2", name: "Bob", skill: ["Python", "Ml"] },
// // //         ],
// // //       },
// // //       {
// // //         deptName: "HR",
// // //         Employee: [{ id: "3", name: "Eve", skill: [] }],
// // //       },
// // //     ],
// // //   },
// // // ];
// // // const enginnering = companyDetail.map((dept) => {
// // //   return companyDetail[0].Department[0].Employee[0].skill[0];
// // // });
// // // console.log(enginnering);

// // // // Q14 Q15
// // // interface Score {
// // //   subject: string;
// // //   marks: number;
// // // }
// // // interface ExamResult {
// // //   studentId: number;
// // //   Score: Score[];
// // //   passed: boolean;
// // // }
// // // const examDetail: ExamResult = {
// // //   studentId: 101,
// // //   Score: [
// // //     { subject: "Hindi", marks: 90 },
// // //     { subject: "English", marks: 100 },
// // //     { subject: "Scince", marks: "85" },
// // //   ],
// // //   passed: true,
// // //   // main.ts:12:87 - error TS2322: Type 'string' is not assignable to type 'number'.

// // //   // 12     Score:[{subject:"Hindi",marks:90},{subject:"English",marks:100},{subject:"Scince",marks:"85"}],passed:true
// // //   //
// // // };
// // // console.log(examDetail);
// // // // Q16 Q17
// // // type UserMsg = "email" | "sms" | "push";

// // // interface MyNotification {
// // //   id: string;
// // //   type: UserMsg;
// // //   content: string;
// // // }

// // // const userInfo: MyNotification[] = [
// // //   {
// // //     id: "101",
// // //     type: "email",
// // //     content: "byMail",
// // //   },
// // //   {
// // //     id: "102",
// // //     type: "sms",
// // //     content: "BySMs",
// // //   },
// // //   {
// // //     id: "103",
// // //     type: "push",
// // //     content: "BySend",
// // //   },

// // //   // //   main.ts:28:7 - error TS2322: Type '"Whatapps"' is not assignable to type 'UserMsg'.
// // //   //      type:"Whatapps",
// // //   {
// // //     id: "104",
// // //     type: "whatsApp",
// // //     content: "ByWhatsApp",
// // //   },
// // // ];
// // // console.log(userInfo);
// // // // Q18 Q19 Q20
// // // //  enum Status{
// // // //     Success="success",
// // // //     Error="error"
// // // // }
// // // // interface Data{
// // // //     message:string,
// // // //     code?:number
// // // // }
// // // // interface ApiResponse{
// // // //     data?:Data,
// // // //     status:Status

// // // // }
// // // // // Q18
// // // // const successReport:ApiResponse={
// // // //     status:Status.Success,
// // // // data:{message:"Response is success",code:204},

// // // // }
// // // // console.log(successReport);
// // // // // Q19
// // // // const errorReport:ApiResponse={
// // // //     status:Status.Error,
// // // // data:{message:"Response is ErrorFull",code:404},

// // // // }
// // // // console.log(errorReport);

// // // // Nested interface
// // // // Nested interfaces first

// // // interface Availability {
// // //   remote: boolean;
// // //   hoursPerWeek: number;
// // // }

// // // interface CommentObj {
// // //   commentId: string;
// // //   author: string;
// // //   message: string;
// // //   timestamp: string;
// // // }

// // // interface TeamMember {
// // //   id: number;
// // //   name: string;
// // //   role: string;
// // //   skills: string[];
// // //   availability: Availability;
// // // }

// // // interface Task {
// // //   taskId: string;
// // //   title: string;
// // //   assignedTo: number;
// // //   dueDate: string;
// // //   status: string;
// // //   comments: CommentObj[];
// // // }

// // // interface Metadata {
// // //   createdBy: string;
// // //   createdAt: string;
// // //   tags: string[];
// // //   priority: number;
// // //   archived: boolean;
// // // }

// // // interface Project {
// // //   id: string;
// // //   name: string;
// // //   status?: string;
// // //   startDate: string;
// // //   endDate: string | null;
// // //   team: TeamMember[];
// // //   tasks: Task[];
// // //   metadata: Metadata;
// // // }

// // // const project: Project[] = [
// // //   {
// // //     id: "abc",
// // //     name: "project1",
// // //     status: "null",
// // //     startDate: "12/12/12",
// // //     endDate: null,
// // //     team: [
// // //       {
// // //         id: 1,
// // //         name: "backend",
// // //         role: "auth",
// // //         skills: ["Ts", "React"],
// // //         availability: { remote: true, hoursPerWeek: 40 },
// // //       },
// // //     ],
// // //     tasks: [
// // //       {
// // //         taskId: "1",
// // //         title: "nest",
// // //         assignedTo: 12,
// // //         dueDate: "12/2/1",
// // //         status: "no",
// // //         comments: [
// // //           {
// // //             commentId: 'ab',
// // //             author:"Abc",
// // //             message:"Hello",
// // //             timestamp:"12"
// // //           }
// // //         ],
        
// // //       },
// // //     ],
// // //     metadata:{
// // //       createdAt:"12/12/12",createdBy:"12/12/13",tags:["A1","A2"],priority:12,archived:true
// // //     }
// // //   },
// // // ];
// // // console.log(project)
// // // // interface Metadata {
// // // //   createdBy: string;
// // // //   createdAt: string;
// // // //   tags: string[];
// // // //   priority: number;
// // // //   archived: boolean;
// // // // }
// // //Hash Map in TS
// // //Simple Exmaples
// // // const studentGrade:Map< string, number>= new Map();
// // // studentGrade.set('Pooja',100);
// // // studentGrade.set('Arti',99);
// // // const checkMarks=studentGrade.get("Juhi");
// // // console.log(checkMarks);
// // //Examples with interface
// // interface Student{
// //   marks:number,
// //   grade:string,
// //   isPassed:boolean
// // }
// // const studentWithMap:Map<string,Student>=new Map();
// // studentWithMap.set("Pooja",
// //   {
// //     marks:90,
// //     grade:'A+',
// //     isPassed:true
// //   }
// // )
// // studentWithMap.set("Arti",
// //   {
// //     marks:99,
// //     grade:'A+',
// //     isPassed:true
// //   }
// // )
// // studentWithMap.set("Kajal",
// //   {
// //     marks:89,
// //     grade:'A',
// //     isPassed:true
// //   }
// // )
// // // one user info 
// // // const st1=studentWithMap.get("Arti");
// // // console.log(st1); 
// // //all data retrival
// // //1.using for Loop
// // // for(const [name,info] of studentWithMap){
// // //   console.log(`${name}`);
// // // //   console.log(` ${info.marks},${info.grade},${info.isPassed}`);
// // //   for(const info of studentWithMap){
// // //     console.log(info);
    
// // //   }
  
// // // }
// // //2.forEach
// // // studentWithMap.forEach((info,name)=>{
// // //   console.log(`${name}`);
// // //   console.log(`${info.marks},${info.grade},${info.isPassed}`);
  
  
// // // })
// //using runtime insert data in map
// // interface UserStatus{
// //  lastSeen:Date
// //   status:'Online'|'Offline'|'Away';
// // }
// // const userStatus:Map<string,UserStatus>=new Map();
// // const userId1='user1';
// // console.log(`Runtime User ${userId1}`);
// // userStatus.set(userId1,{
// //   lastSeen:new Date(),
// //   status:'Online'
// // })
// // const userId2='user2';
// // console.log(`Runtime User ${userId2}`);
// // userStatus.set(userId2,{
// //   lastSeen:new Date(),
// //   status:'Offline'
// // })
// // for(const info of userStatus){
// //   console.log(info);
  
// // }

// // RunTime in ts with interface
// // interface Student{
// //   marks:number,
// //   grade:string,
// //   isPassed:boolean
// // }
// // function displayUser(student:Student){
// //   console.log(`${student.marks},${student.grade},${student.isPassed}`);
  
// // }
// // const runtime={
// //   marks:80,
// //   grade:'A',
// //   isPassed:true
// // }
// // const studentData:Student=runtime;
// // console.log(studentData);
// // //set
// // const uniquetags:Set<string>=new Set();
// // uniquetags.add("Ts");
// // uniquetags.add("Ts");//dupliacted remove
// // uniquetags.add("Java");
// // uniquetags.add("Ms");
// // uniquetags.add("React");//dupliacted remove
// // uniquetags.add("Java");
// // console.log(uniquetags.has("Ts"));//function are applied in sets are add,size,has(value),delete(value), 
// // for(const info of uniquetags){
// //   console.log(info);
// // }
// // //using with interface
// // interface Student{
// //   marks:number,
// //   grade:string,
// //   isPassed:boolean
// // }
// // const uniqueStudent:Set<Student>=new Set();
// // const pooja:Student={marks:100,grade:'A',isPassed:true}
// // const arti:Student={marks:99,grade:'A',isPassed:true}
// // uniqueStudent.add(pooja);
// // uniqueStudent.add(arti);
// // uniqueStudent.delete(pooja);
// // console.log(uniqueStudent.size);
// //for each
// // let students:string[]=["Pooja","Arti","Jyoti","Kajal"];
// // students.forEach((info)=>{
// //   console.log(info);
  
// // })
// // for(const info in students){//return index
// //   console.log(info);
  
// // }
// // for(const info of students){//return value
// //   console.log(info);
  
// // }

// interface Student{
//   name:string,
//   age:number,
//   email:string,
//   add:string

// }
// const additinal:Map<string,Student>=new Map;
// const studentDetail:Student[]=[
//   {name:"Abc",age:12,email:'abc@gmail.com',add:"Ynr"},
//    {name:"Mno",age:12,email:'mno@gmail.com',add:"newDelhi"},
//    {name:"Pqr",age:12,email:'pqr@gmail.com',add:"Banaras"},
// ]
// additinal.set("ist",{name:"Abc",age:12,email:'abc@gmail.com',add:"Ynr"

// })
// console.log(additinal)
// // studentDetail.forEach((info)=>{
// //   console.log(`Name are ${info.name}`);
  
  
  
// // })
// // studentDetail.forEach((info)=>{

// //   console.log(`Age are ${info.age}`);

  
  
// // })
// // studentDetail.forEach((info)=>{

// //   console.log(`Email are ${info.email}`);

  
  
// // })
// // studentDetail.forEach((info)=>{

// //   console.log(`Add are ${info.add}`);

  
  
// // })


// // for(const info in studentDetail){//return value
// //   console.log(info);
  
// // }
// if/else in ts
// interface Student{
//   name:string,
//   age:number,
//   email:string,
// }
// const studentDetail:Student[]=[
//   {name:"Abc",age:12,email:'abc@gmail.com',},
//    {name:"Mno",age:12,email:'mno@gmail.com'},
//    {name:"Pqr",age:12,email:'pqr@gmail.com'},
// ]
// if(studentDetail[0].name==="Abc"){
//   console.log('Abc');
// }
// else{
//   console.log('Adult');
  
// }
//Ternary operator
// interface Student{
//   name:string,
//   age:number,
//   email:string,
// }
// const studentDetail:Student[]=[
//   {name:"Abc",age:20,email:'abc@gmail.com',},
//    {name:"Mno",age:12,email:'mno@gmail.com'},
//    {name:"Pqr",age:19,email:'pqr@gmail.com'},
// ]
//Ternary operator
// interface Student{
//   name:string,
//   age:number,
//   email:string,
// }
// const studentDetail:Student[]=[
//   {name:"Abc",age:20,email:'abc@gmail.com',},
//    {name:"Mno",age:12,email:'mno@gmail.com'},
//    {name:"Pqr",age:19,email:'pqr@gmail.com'},
// ]
// const checkvalid=studentDetail[0].age>=18?"Adult":studentDetail[0].email==="abc@gmail.com"?"validEmail":"invalidEmail";
// console.log(checkvalid);

//Switch statement in ts

// interface UserLogin{
//   type:'Login',
//   userId:string,
//   timeStamp:number,
// }
// interface UserLogout{
//     type:'Logout',
//   userId:string,
//   timeStamp:number,
// }
// interface PurcahseEvent{
//   type:'Purchase'
//   userId:string,
//   productid:string
//   amount:number
// }
// type UserEvent=UserLogin|UserLogout|PurcahseEvent
// function handleEvent(event:UserEvent){
//   switch(event.type){
//     case 'Login':
//     console.log(`User ${event.userId} logged in at ${new Date(event.timeStamp)}.`);
//       break;
    
//   }
//     switch(event.type){
//     case '':
//     console.log(`User ${event.userId} logged out!!.`);
//       break;
//     }
//       switch(event.type){
//     case '':
//  console.log(`User ${event.userId} purchased item ${event.productid} for $${event.amount}.`);
//       break;
    
  
//   }
// }
// const myLoginEvent: UserEvent = { type: 'Login', userId: 'user123', timeStamp: Date.now() };
// const myPurchaseEvent: UserEvent = { type: 'Purchase', userId: 'user123', productid: 'p1', amount: 49.99 };
// console.log(myLoginEvent);
// console.log(myPurchaseEvent);
// function printDay(days:number):void{

// switch(days){
//   case 1:
//     console.log('Monday');
// break
//      case 2:
//     console.log('TuesDay');
//    break;

//      case 3:
//     console.log('Wednesday');
// break;
// }
// }



// let days: number[] = [1, 2, 3, 4, 5, 6, 7];
// days.forEach(printDay);
// While and DoWhile
// const tasksQueue:string[]=["clean room", "buy groceries", "do laundry"];
// while(tasksQueue.length>0){
//   const currectTask=tasksQueue.shift();
//   if(currectTask){
//     console.log(`Process... ${currectTask}`);
    
//   }
// // }
// // console.log("All task completed!!");
// // DoWhile

// const prompt = promptSync();
// const correctUserName="admin";
// const correctPassword=1234;

// let userName:string;
// let password:number;
// let isAuthenticated = false;
// do{
//     console.log('Please Log in');
//     userName=prompt("Enter your Name");
//     password=prompt("Enter Password!!");
//     if(correctUserName===userName&&correctPassword===password){
//         isAuthenticated=true
//         console.log("Login Successfully!!");
        
//     }
//     else{
//                 console.log("Invalid credentials. Please try again.");

//     }
    
// }
// while(!isAuthenticated);