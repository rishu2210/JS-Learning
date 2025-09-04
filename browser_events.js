// let a=document.getElementsByClassName("container")[0]
// a.onclick = () => {
//     let b = document.getElementsByClassName("container")[0]
//     b.innerHTML = "Hello World!"
// }

let x=function(e){
    // console.log(e.target)
    console.log(e)
    alert("Hello world1!")
}
// let x=function(event){
//     console.log(event.target)
//     console.log(event.type,event.clientX,event.clientY)
//     // alert("Hello world1!")
// }

// let y=function(e){
//     console.log(e)
//     alert("Hello world2!")
// }



btn.addEventListener('click',x)

// btn.addEventListener('click',y)



let a = prompt("what is your favourite number?");

if(a=="2"){
    btn.removeEventListener('click',y)
}