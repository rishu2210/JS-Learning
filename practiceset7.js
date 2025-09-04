//create a navbar and change the color of its first element to red
document.getElementsByTagName("nav")[0].firstElementChild.style.color="yellow"
// document.getElementsByTagName("nav")[0].firstElementChild.style.color="green"
document.getElementsByTagName("nav")[0].lastElementChild.style.color="green"

Array.from(document.getElementsByTagName("li")).forEach(element =>{
    element.style.background="red";
})