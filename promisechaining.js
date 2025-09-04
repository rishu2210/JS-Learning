// let p1= new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         console.log("Resolved after 2 seconds")
//         resolve(56)
//     },2000)
// })

// p1.then((value)=>{
//     console.log(value)
//     let p2=new Promise((resolve,reject)=>{
//         setTimeout(()=> {
//             resolve("Promise 2")
//         },5000)
//     })
//     return p2
// }).then((value)=>{
//     console.log(value)

//     // return 2
// }).then((value)=>{
//     console.log("Goodbye")
// })


const loadScript=(src)=>{
    return new Promise((resolve,reject) =>{
    let script = document.createElement("script")
    script.type = "text/javascript"
    script.src = src
    document.body.appendChild(script)

    script.onload = () =>{
        resolve(1)
    }

    script.onerror = () =>{
        reject(0)
    }
})
}

let p1 = loadScript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js")
p1.then((value)=>{
    console.log(value)
    return loadScript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js")
}).then((value)=>{
    console.log("Second script is ready")
}).catch((error)=>{
    console.log("We are sorry but we are having some problem in loading this script")
})