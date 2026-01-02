// console.log("hello world")
// alert("Good Morning")
// document.writeln("Welcome to Javascript")

// const pi=3.14
// console.log(typeof(pi))
// console.log(pi)


// // pi=2  //error
// // const pi=2 //error

// var idName="anjanaHari" // use camel casing for variable names
// console.log(idName)

// let profession = "Trainer"
// console.log(profession)
// profession = "FSD Trainer" //error
// console.log(profession)

// var idName="sana"
// console.log(idName)

// // let has block-level scope and you cannot redeclare the variable
// // let profession = "Teacher" //error

// // arithmetic
// console.log(4/3+1)
// console.log(10%5) //modulus ...gives remainder
// console.log(2**5)  //exponent **

// // assignment
// let a=2
// a+=3
// console.log(a) //5

// let b=10
// b*=5
// console.log(b) //50

// let flag1=true
// let flag2=false

// // logical operators
// console.log(flag1 || flag2)  //OR
// console.log(flag1 && flag2)  //AND
// console.log(!flag1)          //NOT

// console.log(flag1 == flag2) //checks for values in flag1 and flag2

// let c=10
// let d="10"
// console.log(c==d) //true //value comparison 
// console.log(c===d) //false //value and type comparison

// console.log(c>=d) //true, here also value comparison
// res = (flag1 != flag2) || (2 == 3)
// console.log(res) //true

// // conditional statements
// let x=10
// let y=20
// if (x>y){
//     console.log(`${x} is greater than ${y}`)//egma 6 (e6)? syntax of js...template to combine strings
// }
// else if(x<y){
//     console.log(`${x} is less than ${y}`)
// }
// else{
//     console.log("the numbers are equal")
// }
/////////////////////////




// // time
// let time = new Date().getHours() //Gets the hours in a date, using local time
// if (time < 12){
//     console.log("Good Morning")
// }
// else if (time >= 12 && time <=18){
//     console.log("Good Afternoon")
// }
// else{ // >18 hrs
//     console.log("Good Evening")
// }

// //loops
// //for loop
// let sum=0
// for(let i=0; i<=10; i++){
//     sum+=i
// }
// console.log(`sum of first 10 numbers is :${sum}`)


// sum=0
// for(let i=0; i<=10; i++){
//     if(i%2==0){
//         sum+=i
//     }
// }
// console.log(`sum of even numbers in 1 to 10 range is :${sum}`)



// //reference types -objects, arrays etc

// //Objects
// let student = {
//     name:"Hari",
//     age:22,
//     hobby:"Singing"
// }

// console.log(student)
// console.log(student.age)

// //arrays
// let seasons =['winter', 'summer', 'spring', 'autumn']
// console.log(seasons)  //Array(4) [ "winter", "summer", "spring", "autumn" ]
// console.log(seasons.length) //4
// console.log(seasons[1]) //summer

// for (i=0; i<seasons.length; i++){
//     console.log(seasons[i]);
// }

// console.log(seasons[10]) //undefined : also a datatype in js



// //functions
// function sumEvenNumbers(n){
// let sum=0
//    for(let i=0; i<=n; i++){
//     if(i%2==0){
//         sum+=i
//     }
// } 
// // console.log(sum)
// return sum
// }
// let result = sumEvenNumbers(10) // let n =10 // sumEvenNumbers(n)
// console.log(result)



// //voting age eligibility
// function checkVoteEligibility(age){
// if(age >= 18){
//     return "yes"
// }
// else{
//     return "no"
// }
// }
// let elig = checkVoteEligibility(22)
// console.log(elig)

// //array of Objects
// const employees = [
//     {name: "Jake", age:27},
//     {name: "Sana", age:22},
//     {name: "Ali", age:30},
//     {name: "Helen", age:29}
// ]

// // forEach, not used much instead,  arrow
// employees.forEach(display)

// function display(val){
//     console.log(val.name)
// }

// //
// let numbers =[10, 20, 30, 40, 50]
// numbers.forEach(display5)

// function display5(val){
//     console.log(val*5)
// }


// //arrow functions
// //to make code more concise
// // function add(a,b){
// //     return a+b
// // }

// // const add=(a,b)=> {
// //     return a+b
// // }

// // OR

// const add=(a,b)=> a+b
// console.log(add(5,2))


// //
// let sumEvenNumbers1=(n)=>{
// let sum=0
//    for(let i=0; i<=n; i++){
//     if(i%2==0){
//         sum+=i
//     }
// } 
// return sum
// }
// console.log(sumEvenNumbers1(10))



// // to do convert display function in arrow form