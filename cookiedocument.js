console.log(document.cookie)
document.cookie = "name=rishu11224"
document.cookie = "name2=rishu1122434"
let key = prompt("enter your key")
let value = prompt("enter your value")
document.cookie =`${encodeURIComponent(key)}=${encodeURIComponent(value)}`
console.log(document.cookie)