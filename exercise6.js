//create a TODO list app capable of storing your todos in local 
// storage.Add an option to create,delete and access all the  Todos.
submit.addEventListener("click",(e)=>{
    e.preventDefault()
    let titlec = title.value
    let descc = desc.value
    localStorage.setItem("todo",JSON.stringify([titlec,descc]))
    console.log(e)
    todo.innerHTML=`
    <h1>${titlec}</h1>
    <p> ${descc}</p>
    `
    title.value = " "
    desc.value = " "
})

deleteBtn.addEventListener("click",(e)=>{
    e.preventDefault()  //isko lagane se reload nii hoga
    localStorage.removeItem("todo")
    todo.innerHTML=" "
})  
