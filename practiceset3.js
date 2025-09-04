/*let marks = {
    rishu : 50,
    vaishu : 60,
    raj : 70,
    sheela : 55
}
//using for loop
// for(let i=0;i<Object.keys(marks).length;i++){
//     console.log("The marks of "+Object.keys(marks)[i]+ " are "+ marks[Object.keys(marks)[i]])
// }

//using for-in loop
for(let key in marks){
    console.log("The marks of "+ key +" are "+ marks[key])
}*/

//Program to print try again until a user enters the correct number
/*let cn=5
let i
while(i!=cn){
    i=prompt("Enter a number")
    console.log("Try again")
}
console.log("You have entered a correct number")
*/
//function to print the mean of three numbers 
function mean(x,y,z){
    return (x+y+z)/3
}
// let a=1;
// let b=2;
// let c=3;

console.log("Mean is ",mean(a,b,c))
// const mean = (a,b,c) =>{
//     return (a+b+c)/3
// }
// console.log("Mean is ",mean(1,2,3))