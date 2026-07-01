// var a = 23
// a = a+1

// {
//     // var a = 26
//      let a = 26
//     //  const a = 27
//     console.log(a);
// }
// console.log(a);
// // type of null is object 


// let age = 17;

// if( age == 18){
//     console.log("You are eligible for voting");
// }
// else if(age == 0){
//     console.log("Age cannot be zero");
// }
// else{
//     console.log("You are not eligible for voting");
// }`


// let a =1;

// for( i=1; i<=5; i++){
//      console.log(a);
//     a+=1;
   
// }

// let obj ={
//    name:"John",
//    age: 30,
//    city : "New York"
// }
// for (let key in obj){

//    let element = obj[key]; 
//    console.log(key,element);
// }


// let func1 = (a,b) => { 
//    console.log(" sum is", a+b);
// }

// func1(2,3);

let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let operator = prompt("Enter operator (+, -, *, /):");

let random = Math.random();

if (random < 0.1) {   // 10% chance -> faulty
    switch (operator) {
        case "+":
            console.log("Result:", num1 - num2);
            break;

        case "*":
            console.log("Result:", num1 + num2);
            break;

        case "-":
            console.log("Result:", num1 / num2);
            break;

        case "/":
            console.log("Result:", num1 ** num2);
            break;

        default:
            console.log("Invalid Operator");
    }
} else {              // 90% chance -> correct
    switch (operator) {
        case "+":
            console.log("Result:", num1 + num2);
            break;

        case "*":
            console.log("Result:", num1 * num2);
            break;

        case "-":
            console.log("Result:", num1 - num2);
            break;

        case "/":
            console.log("Result:", num1 / num2);
            break;

        default:
            console.log("Invalid Operator");
    }
}