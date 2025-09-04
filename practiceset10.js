//use a free ApI from the internet and feed your app with live data 
let url = "https://kinduff.github.io/dog-api/"
let response=fetch(url)

response.then((v)=>{
    return v.json()

}).then((contests)=>{
    console.log(contests)
    ihtml=""
    for(item in contests){
        console.log(contests[item])
        ihtml +=`
        <div class="card" style="width: 18rem;">
            <img src="..." class="card-img-top" alt="...">
            <div class="card-body">
            <h5 class="card-title">${contests[item].name}</h5>
            <p class="card-text"><a href="${contests[item].url}">Visit Here</a></p>
            <p>Starts at:${contests[item].start_time}
            <p>Starts at:${contests[item].end_time}
            <a href="#" class="btn btn-primary">Go somewhere</a>
            </div>
        </div>
        `
    }
    cardContainer.innerHTML =ihtml
})
