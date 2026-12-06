
// 🌟Question 1 — Array methods + conditions

// Your task:
// 1. Filter numbers greater than 30.
// 2. Keep only even numbers.
// 3. Multiply each remaining number by 2.
// 4. Print the final array.

// const numbers = [12, 25, 30, 45, 50, 65, 80, 95];

// const result = numbers.filter((el)=>{
//     const grt30 = el>30;

//     const evenNumx2 = grt30 && el%2===0;

//     return evenNumx2;    

// });

// console.log(result.map(el=>el*2))



// 🌟Question 2 — Object + Array methods

// Find employees whose salary is greater than ₹30,000 and return only their names.

// const employees = [
//     { name: "Aman", salary: 25000 },
//     { name: "Rahul", salary: 40000 },
//     { name: "Krish", salary: 30000 },
//     { name: "Neha", salary: 50000 }
// ];

// const userFind = employees
//                 .filter(el=> el.salary>30000)
//                 .map(el=>el.name)

// console.log(userFind);


// 🌟Question 3 — Find the highest salary

// Your task: Find the employee who has the highest salary and print their complete object (name and salary).

// const employees = [
//     { name: "Aman", salary: 25000 },
//     { name: "Rahul", salary: 40000 },
//     { name: "Krish", salary: 30000 },
//     { name: "Neha", salary: 50000 }
// ];

// const highSalaryUser = employees
// .reduce((prev, curr.salary)=>{
    //     const find =prev.salary>curr.salary.salary ? prev:curr.salary;
    //     return find;
    // })
    
    // console.log(highSalaryUser);
    
    

// 🌟Question 4 — Second-highest salary
// Find the employee with the second-highest salary and print their complete object.

//                                      part 1-use sort

    // const employees = [
    //     { name: "Aman", salary: 25000 },
    //     { name: "Rahul", salary: 40000 },
    //     { name: "Krish", salary: 30000 },
    //     { name: "Neha", salary: 50000 }
    // ];


    // // const secHigheshSalary = employees
    // // .map(el=>el.salary)
    // // .sort()
    

    // // console.log(secHigheshSalary[secHigheshSalary.length-2]);


    // const data= employees.
    // sort((a,b)=>b.salary - a.salary)

    // console.log(data[1])

//                                      part 2-use reduce 

// const employees = [
//         { name: "Aman", salary: 25000 },
//         { name: "Rahul", salary: 40000 },
//         { name: "Krish", salary: 30000 },
//         { name: "Neha", salary: 50000 }
//     ];

// const secHigheshSalary = employees
// .reduce((prev,curr)=>{

//     if(curr.salary > prev.first.salary){
//         prev.second = prev.first;
//         prev.first = curr;
//     }else if(curr.salary > prev.second.salary){
//         prev.second = curr;
//     }
//     return prev;
//     },{
//     first: { salary: -Infinity },
//     second: { salary: -Infinity }
// });


// console.log(secHigheshSalary.second)



// // 🌟Question 4 — find lowest salary using reduce()


// const employees = [
//         { name: "Aman", salary: 25000 },
//         { name: "Rahul", salary: 40000 },
//         { name: "Krish", salary: 30000 },
//         { name: "Neha", salary: 50000 }
//     ];


// const lowestOne = employees.reduce((prev, curr)=>{
   
//     if(curr.salary<prev.salary){
//         prev = curr;
//     }
//     return prev;
// })

// console.log(lowestOne);


//🌟 Question 5 — Remove duplicate values

// const numbers = [10, 20, 30, 20, 40, 10, 50, 30];

// const uniQ = numbers.filter((value,index)=>
// numbers.indexOf(value)===index)

// console.log(uniQ);

// // Remember this interview concept
// // - indexOf(value) === index → keeps the first occurrence (unique values).
// // - indexOf(value) !== index → keeps subsequent occurrences (duplicates).



//🌟Question 6 — Find duplicate values only once

// const numbers = [10, 20, 30, 20, 40, 10, 50, 30];

// const dubliCates = numbers
// .filter((value, index)=>numbers.indexOf(value)!==index);

// console.log(dubliCates);



// 🌟Question 7 — Modify your existing code so that even if a number appears three or four times, it appears only once in the duplicate result;

// const numbers = [10, 20, 20, 20, 30, 10];

// const num3to4 = numbers
// .filter((val, idx)=> numbers.indexOf(val)!==idx && numbers.indexOf(val)===numbers.lastIndexOf(val));

// console.log(num3to4);



// 🌟Question 8 — Given this array, return only the names of employees whose salary is above the average salary.

// const employees = [
//     { name: "Aman", salary: 25000 },
//     { name: "Rahul", salary: 40000 },
//     { name: "Krish", salary: 30000 },
//     { name: "Neha", salary: 50000 }
// ];  

// const avgSalary = employees
// .reduce((prev, curr)=> prev+curr.salary,0)/employees.length;

// const highEarners = employees
// .filter(el=>el.salary > avgSalary)
// .map(el=> ({"name": el.name}))


// console.log(highEarners);




//🌟 Question 9- Ready to try a question involving sort() and filter() together?

// Task:
// 1. Filter products with a price above ₹1,000.
// 2. Sort them from highest price to lowest.
// 3. Return only their names.

// const products = [
//     { name: "Laptop", price: 55000 },
//     { name: "Mouse", price: 500 },
//     { name: "Keyboard", price: 1500 },
//     { name: "Monitor", price: 12000 },
//     { name: "Headphones", price: 3000 }
// ];

// const highPrice = products
// .filter(el=>el.price>1000)
// .sort((a,b)=>b.price-a.price)


// console.log(highPrice)


// // Interview tip: Remember the sequence:
// // - filter() → selects
// // - sort() → arranges
// // - map() → transforms



// 🌟Question 10-Find the top 2 products

// Your tasks:
// 1. Filter products costing more than ₹2,000.
// 2. Sort them from highest to lowest price.
// 3. Return only the top 2 product names.

// const products = [
//     { name: "Laptop", price: 55000 },
//     { name: "Mouse", price: 500 },
//     { name: "Keyboard", price: 1500 },
//     { name: "Monitor", price: 12000 },
//     { name: "Headphones", price: 3000 },
//     { name: "Phone", price: 40000 }
// ];


// const twoProducts = products
// .filter(el=>el.price >2000)
// .sort((a,b)=> b.price-a.price)
// // .slice(0,2)
// // .map(el=>el.name)

// // console.log(twoProducts)
// console.log([twoProducts[0].name, twoProducts[1].name])




// 🌟Question 11-Write code to find the first student who scored more than 80 marks.

// const students = [
//     { name: "Aman", marks: 45 },
//     { name: "Rahul", marks: 85 },
//     { name: "Neha", marks: 92 },
//     { name: "Krish", marks: 65 }
// ];


// const findFirst = students
// .find(el=>el.marks >80);

// console.log(findFirst);


// 🌟Question 12- ind whether at least one student scored below 40.

// const students = [
//     { name: "Aman", marks: 45 },
//     { name: "Rahul", marks: 85 },
//     { name: "Neha", marks: 92 },
//     { name: "Krish", marks: 65 }
// ];

// const belowScore40 = students
// .some(el=>el.marks < 40)


// console.log(belowScore40)


// // 🌟Question 13- Find whether at least one student scored exactly 92.

// const students = [
//     { name: "Aman", marks: 45 },
//     { name: "Rahul", marks: 85 },
//     { name: "Neha", marks: 92 },
//     { name: "Krish", marks: 65 }
// ];


// const findUser92 = students
// // .filter(el=>el.marks === 92);
// .every(el=>el.marks<100)


// console.log(findUser92);

// 🌟Question 14- JavaScript Object Destructuring
// const employee = {
//     name: "Rahul",
//     salary: 35000,
//     department: "IT",
//     city: "Delhi"
// };

// // const name1 = employee.name;
// // const dep = employee.department;

// // console.log(name1);
// // console.log(dep);


2// const {name: employeeName, salary} =employee;

// console.log(employee,salary)


// 🌟Question 15- Extract city using destructuring and assign "Mumbai" as its default value.

// const user = {
//     name: "Aman",
//     age: 25
// };

// const {city = "mumbai"} = user;

// console.log(city);

// 🌟Question 16- Nested object destructuring
// Try extracting city from this nested object:

// const employee = {
//     name: "Rahul",
//     address: {
//         city: "Delhi",
//         country: "India"
//     }
// };

// // console.log(employee.address.country);
// // console.log(employee.name);

// const{name, address:{country}}=employee;

// console.log(name);  
// console.log(country);

// // 🌟Question 17- Rename + default value + nested destructuring

// const employee = {
//     name: "Krish",
//     salary: 35000,
//     address: {
//         city: "Delhi",
//         country: "India"
//     }
// };


//  const{name=employeename,salary, address:{city}, department="IT"} = employee;

//  console.log(name,salary,city, department);


// 🌟Question 18- What is array destructuring?

// const fruits = ["Apple", "Mango", "Banana", "Orange"];

// const[firstFuit, ,thirdFruit] = fruits;

// console.log(firstFuit); 
// console.log(thirdFruit); 


// 🌟Question 19- Default values in array destructuring

// const numbers = [10, 20];

// const[, ,thirdNum = 100] = numbers;

// console.log(numbers);


// 🌟Question 20- Extract name and skills using destructuring, then create a new object that contains all the original properties plus role: "Frontend Developer".

// const user = {
//     name: "Krish",
//     age: 24,
//     city: "Delhi",
//     skills: ["HTML", "CSS", "JavaScript"]
// };

// const{name,skills}=user;

// console.log(name, skills)


// const newObj = {
//     ...user,
//     role: "Frontened Engineer"
// }

// console.log(newObj)


// 🌟Question 21 Combining everything

// const user = {
//     name: "Krish",
//     age: 24,
//     city: "Delhi",
//     skills: ["HTML", "CSS", "JavaScript"]
// };


// const userNew = {
//     ...user,    
//     age: 25,
//     exprience: "fresher"
// }

// const {name:userName} = userNew;

// console.log(userNew)
// console.log(userName)


// 🌟Question 22 -Callback with an anonymous function

// function calculate(a,b, callback){
//     callback(a+b);
// }

// calculate(10,20, function(result){
//     console.log(result);
// });


// 🌟Question 23 What will be the output?

// function multiply(){
//     return function(a,b){
//         console.log(a*b)
//     };
// }

// const answer =multiply();


// 🌟Question 24 ?
 
// function counter(){
//     let count = 0;
//     return function(){
//         count++;
//         console.log(count);
//     };
// };

// const result = counter();

// result();
// result();
// result();



// 🌟Question 25 What will be the output?

// function counter(){
//     let count =0;
     
//     return function(){
//         count++;
//         return count
//     };
// };

// let first = counter();

// console.log(first());
// console.log(first());

// let second = counter();
// console.log(second());


// 🌟Question 26 explain whether increment and decrement share the same count variable.?

// function counter(){
//     let count =0;

//     return{
    
//         increase: function(){
//             count++;
//             console.log(count);
//         },
//         decrease: function(){
//             count--;
//             console.log(count)
//         }
//     };

// };

// let result =counter();

// result.increase();
// result.increase();
// result.decrease();
// result.decrease();



// 🌟Question 27 Create a private counter using closures?

// Task: Write a function called createCounter() that:
// 1. Creates a private variable count starting at 0.
// 2. Returns an object with three methods:
//    - increment() – increases count by 1.
//    - decrement() – decreases count by 1.
//    - getCount() – returns the current count. ?



// function createrCounter(){
//     let count = 0;

//     return {
//         increment: function(){
//             count++;
//             console.log(count)

//     },
//        decrement: function(){
//             count--;
//             console.log(count)

//     },
//     getCount: function(){
//         return count;
//     }
// }
// }

// let counter = createrCounter();

// counter.decrement()
// counter.increment()
// counter.increment()

// console.log(counter.count);  
// console.log(counter.getCount());


// 🌟Question 28 what is this keyword??

// const user = {
//     name: "krissh",
//     age: 24,

//     showDetails: function(){
//         console.log(this.name);
//         console.log(this.age);
//     }
// };

// user.showDetails();



// 🌟Question 29    what will be the output??

// const user={
//     name:"krissh",
//     age: 26,

//     showdetails: function(){
//         console.log(this.name)
//     }
// };

// const user2= user.showdetails;

// user2();


// 🌟Question 30  what will be the output??

// const student ={
//     name:"krrish"

//     , show:function(){
//         const arrow=()=>{
//             console.log(this.name)
//         }

//         arrow();
//     }
// };

// student.show()



// 🌟Question 31 call ?

// const user={
//     name:"krissh"
// }

// function details(age,role){
//     console.log(this.name);
//     console.log(age);
//     console.log(role); 
// }

// details.call(user,25,"developer");


// 🌟Question 32 apply ?

// const user = {
//     name:"rahul"
// }

// function introduction(city, profession){
//     console.log(this.name,"from city:",city);
    
//     console.log("profession:", profession);
// }

// introduction.apply(user,["Delhi","Frontend Developer"]);



// // 🌟Question 33 ?

// const user = {
//     name:"rahul"
// };

// function showRole(role){
//     console.log(this.name+"is a"+role);
// }

// const result = showRole.bind(user,"developer");

// result();
// result();


const person = {
    name: "Krish"
};

function introduce(city, profession) {
    console.log(this.name + " from " + city);
    console.log("Profession: " + profession);
}

introduce.apply(person, ["Delhi", "Frontend Developer"]);