let a1 = 50;
console.log(a);
a1 = "ravi";
console.log(a);


const item = {
    "ravi": false,
    "shubu":  true,
    "hars":  57,
    "roha":  undefined
 }
 console.log(item["roha"])

let a = "ravi"
let b = 91
console.log(a+b)
console.log( typeof a)
console.log( typeof b)


const a2={
    name : "ravi",
    saction : 1,
    isprincipal : true
}
a2['name']="harry"
a2['firenf']="hars"
console.log(a1)


let a3 = 10
let b3 = 4

a<b?console.log("yes"):console.log("no")

console.log(a<b && a==10)
console.log(a>b && a==8)
console.log(a<b || a>b)
console.log(a<b || a==10)
console.log(a>b && b==10)


let marks = 70;
if(marks>90){
    console.log("A",marks);
}
else if(marks>60){
    console.log("B",marks);
}
else if(marks>40){
    console.log("C",marks)
}
else{
    console.log("fail")
}