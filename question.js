const users = [
  { id: 1, name: "Alice", age: 25, city: "Delhi" },
  { id: 2, name: "Bob", age: 30, city: "Mumbai" },
  { id: 3, name: "Charlie", age: 22, city: "Delhi" },
  { id: 4, name: "David", age: 35, city: "Pune" },
];

let newArr = users.map((person) => {
  return `${person.name} (${person.age})`;
});

console.log(newArr);



    

//First user live in Delhi
let istUser=users.find(user=>user.city=="Delhi")
console.log(istUser);

//get all user live in delhi
let allgetUser = users
  .filter(user => user.city ==="Delhi")
  .map(user => user.name);
  console.log(allgetUser);
  

