async function rishu (){
    let delhiWeather = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("27 Deg")
        },2000)
    })
    let bangloreWeather = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("32 Deg")
        },5000)
    })
    
    // delhiWeather.then(alert)
    // bangloreWeather.then(alert)
    console.log("Fetching Delhi Weather Please Wait....")
    let  delhiW = await delhiWeather
    console.log("Fetched Delhi Weather: "+delhiW)

    console.log("Fetching Banglore Weather Please Wait....")
    let  bangloreW = await bangloreWeather
    console.log("Fetched Banglore Weather is : "+bangloreW)
    
    return[delhiW,bangloreW]
}
console.log("Welcome to weather control room")
let a=rishu()
a.then((value)=>{
    console.log(value)
})
