const a = async (text,n=2) =>{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve(text)
        },1000 *n)
    })
}


function sum (a,b,c){
    return a+b+c
}

let x= [1,2,3]
console.log(sum(...x));

(async ()=>{
        let text= await a("I am resolving after 1 second",1) 
        console.log(text)
        text = await a("I am resolving after 4 seconds",4)
        console.log(text)
    }
)()

// function simpleInterest(p,r,t){
//     return (p*r*t)/100;
// }
// console.log(simpleInterest(1000,5,1))