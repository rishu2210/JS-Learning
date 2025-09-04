let p = fetch("https://goweather.herokuapp.com/weather/New%20York")
p.then((response)=>{
    console.log(response.status)
    console.log(response.ok)
    return response.json()
}).then((response)=>{
    console.log(response)
})   