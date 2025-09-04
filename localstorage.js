//local storage
let key=prompt("Enter the key")
let value=prompt("Enter the value")

localStorage.setItem(key,value)

// localStorage.getItem(key)

console.log(`The value at ${key} is ${localStorage.getItem(key)}`)

if(key=="red" || key=="blue"){
    localStorage.removeItem(key)
}

if(key==0){
    localStorage.clear()  
}

//session storage

// sessionStorage.setItem("Name","Rishu")
// sessionStorage.getItem("Name")
// sessionStorage.removeItem("Name")
// sessionStorage.clear()

window.onstorage = (a)=>{
    alert("changed")
    console.log(a)
}