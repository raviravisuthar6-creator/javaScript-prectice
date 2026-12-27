ce = 50 - 15;
console.log(difference); 
const btn = document.getElementById("prompt-btn");
 const output = document.getElementById("output");
 const btn2 = document.getElementById("btn2");
 const text =document.getElementById("text");

 let userName = "ravindrar"
btn.addEventListener("click", () => {
    const userName = prompt("hey i am good" ,"yes");
    output.textcontain = "hello" + userName + "!";
});

btn2.addEventListener("click" ,() => {
    constfirstName = prompt("hello" , "name")
});

let name5="ravindrasuthar";
console.log(name1[name5.length - 5])
console.log(name5.length);

console.log(name.indexOf("ravindrasuthar"));

let char = String.fromCharCode(66);
console.log(char);

let letter = "B"
console.log(letter.charCodeAt(0));

let letter2 = String.fromCharCode("b");
console.log(letter);

let symbol = "%"
console.log(symbol.charCodeAt(0));

let letter3 = String.fromCharCode(89)
console.log(letter3)

let firstName = "ravindrasuthar"
let result = firstName.includes("suthar");
console.log(result)

let name = "hy kese ho"
let resutl = name.slice(0,5);
console.log(resutl)

let message1 = "Helloworld!";
let world = message.slice((5));

console.log(world);

let message2 = "I love JavaScript!";
let language = message.slice(-15);

console.log(language);
let message = "I love JavaScript!";
let language2= message.slice(7, 17);

console.log(language2);



let new1 = "ravindra kumar suthar";
let gretting = new1.toUpperCase()

console.log(gretting)

let new2 ="RAVINDRA KUMAR SUTHAR";
let grate = new2.toLowerCase()
console.log(grate)

let new3 ="   RAVINDRA KUMAR SUTHAR       ";
let gratee = new3.trimEnd()

console.log(gratee)

let greeting = "Hello, World!";
let uppercaseGreeting = greeting.toUpperCase();
console.log(uppercaseGreeting);

let text1 = "I love JavaScript!";
console.log(text1);
let newText = text1.replace("JavaScript", "coding");
console.log(newText);

let word = "Hello";
let repeatedWord = word.repeat(5);
console.log(repeatedWord);

let count = 4;
let word2 = "Test";
let repeatedWord2 = word2.repeat(count);
console.log(repeatedWord2);

const positiveInteger = 100;
const negativeInteger = -25;
const zero = 0;

console.log(typeof positiveInteger);
console.log(typeof negativeInteger);
console.log(typeof zero);




const subtractionResult = '10' - 5;
console.log(subtractionResult); // 5
console.log(typeof subtractionResult); // number

const multiplicationResult = '10' * 2;
console.log(multiplicationResult); // 20
console.log(typeof multiplicationResult); // number

let dayOfWeek = 2;

switch (dayOfWeek) {
    case 1:
        console.log("It's Monday! Time to start the week strong.");
        break;
    case 2:
        console.log("It's Tuesday! Keep the momentum going.");
        break;
    case 3:
        console.log("It's Wednesday! We're halfway there.");
        break;
    case 4:
        console.log("It's Thursday! Almost the weekend.");
        break;
    case 5:
        console.log("It's Friday! The weekend is near.");
        break;
    case 6:
        console.log("It's Saturday! Enjoy your weekend.");
        break;
    case 7:
        console.log("It's Sunday! Rest and recharge.");
        break;
    default:
        console.log("Invalid day! Please enter a number between 1 and 7.");
}

// let eligibilityStatus;

// // if (creditScore >= 750 && annualIncome >= 80000) {
// //     eligibilityStatus = "Eligible for premium loan rates.";
// // } else if (creditScore >= 700 && annualIncome >= 50000) {
// //     eligibilityStatus = "Eligible for standard loan rates.";
// // } else if (creditScore >= 650 && annualIncome >= 40000) {
// //     eligibilityStatus = "Eligible for subprime loan rates.";
// // } else if (creditScore < 650) {
// //     eligibilityStatus = "Not eligible due to low credit score.";
// // // } else {
// //     eligibilityStatus = "Not eligible due to insufficient income.";
// // // }

// // // console.log(eligibilityStatus);

// // function greet() {
// //     console.log("hello ravindra")
// // };

// // greet();

// function greet(name){
//     console.log("hello " +   name +".")
// }

// // // greet("ravi");
// // // greet("anil kumar ");
// // // greet("kese ho");

// // function calCultsum(n1 ,n2){
// //          return n1 + n2;

// //  }

// //  console.log(calCultsum(5,6));

// function ravi(name="gest"){
//     console.log("hello" + name + "!")
// }
// ravi();
// ravi("ravi");

// function sum(num1 , num2){
//     return num1 + num2
// }

// // function mystery(a, b = 3) {
// //   return a * b;
// // }
// // console.log(mystery(4));

// // const greetings = (name) => {
// //   console.log("Hello, " + name + "!");
// // };

// // greetings("ravindra");

// const calculateArea = (width, height) => {
//   const area = width * height;
//   return area;
// };

// console.log(calculateArea(5, 5));

// let globalVar = "i am a ravindra";

// function GlobalVar() {
//     console.log(globalVar);
// }

// GlobalVar();

// let ravi = "hey kese ho"

// function name() {
//     console.log(ravi)
// }
// name();

// let name ="ravindra kumar suthar"

// function newname(){
//     console.log(name)
// // }

// // newname();
// // newname();
// //
// function name(){
//     let massage = " hello kese ho"
//     console.log(massage)
// }
// name();
// name();

// let fruits = ["apple", "banana","mango" , "orange"];
// console.log(fruits[0]);
// // console.log(fruits[3]);
// // console.log(fruits[2]);

// // console.log(fruits.length)

// // let fruits = ["apple", "banana", "cherry"];
// // fruits[3] = "mango";
// // console.log(fruits);

// const fruits = ["apple", "banana"];
// const newLength = fruits.push("orange");
// const new1 = fruits.push("mango");
// console.log(newLength);
// console.log(fruits);
// console.log(new1)

// const fruits = ["apple", "banana"];
// const fruits1 = fruits.push("This", "will", "not", "work");
// console.log(fruits1);
// console.log(fruits)

// const fruits = ["apple","mango","banana"];
// console.log(fruits)
// const fruits1 = fruits.pop();
// console.log(fruits1)

// console.log(fruits)

// let numbers = [2, 3];
// let newLength = numbers.unshift(4);
// console.log(numbers);
// console.log(newLength);

// let name = ["ravi","kamlesh"]
// let new1 = name.unshift("harsh")
// console.log(name);
// console.log(new1);

// let fruits = ["apple", "banana", "orange"];

// let [first, third,second] = fruits;

// console.log(first);
// console.log(second);
// console.log(third);

// let numbers = [1, 2];
// let [a, b, c = 3, d = 4] = numbers;

// console.log(d);
// console.log(a);
// console.log(b);
// console.log(c);

// let fruits = ["apple", "banana", "orange", "mango","banana", "kiwi"];
// let [first, second, ...rest] = fruits;

// console.log(first);  // "apple"
// console.log(second); // "banana"
// console.log(rest);

// let name ="RAVINDRA"
// let new1 =name.split("");
// console.log(new1)

// let str = "coding";
// let reversed = str.split("").reverse().join("");
// console.log(reversed);

// let a = 50;
// console.log(a);
// a = "ravi";
// console.log(a);
