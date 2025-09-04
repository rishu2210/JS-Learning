// let arr=[1,2,3,4,5,6,7,83]
// let a=prompt("Enter a number")
// a=Number.parseInt(a)
// arr.push(a)
// console.log(arr)

// problem 2keep adding number to the array until 0 is added to it

// let arr=[1,2,3,4,5,6,7,83]
// let a;
// do {
//     a=prompt("Enter a number")
//     a=Number.parseInt(a)
//     arr.push(a)
// }while(a!=0);
// console.log(arr)

//filter for numbers divisible by 10 from a given array

/*let arr=[10,20,3,40,5,60,70,83]
let n=arr.filter((x)=>{
    return x%10==0
})
console.log(n)*/

//using map make square of the elements of he array
/*let arr=[10,20,3,40,5,60,70,83]
let n=arr.map((x)=>{
    return x*x
})
console.log(n)*/

// using reduce function find the factorial of the numbers 
let arr=[1,2,3,4]
let n=arr.reduce((x1,x2)=>{
    return x1*x2
})
console.log(n)

