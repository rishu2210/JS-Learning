// let arr = [3,4,7,3,8,9,2]
// let [a,,c,,...rest] =arr
// console.log(a,c,rest)
// let {a,b}={a:1,b:5}
// console.log(a,b)
   

//spread operator
let arr1 = [3,4,7]
let obj1 = {...arr1}
console.log(obj1)

function sum(v1,v2,v3){
    return v1+v2+v3
}

console.log(sum(...arr1))

// let obj2={
//     name:"Harry",
//     company:"Company xyz",
//     address:"XYZ"
// }

// console.log({...obj2,name:"Rishu"})
// console.log({name:"Rishu",...obj2}) //this will print the obj2 without changing any value
