

const userName = document.querySelector("#username"); 
const buttonAdd = document.querySelector("#button_add"); 
const buttonCancel = document.querySelector("#button_cancel");
const para = document.querySelector("p");  
let userData; 

buttonAdd.addEventListener("click", () =>{
    userData = userName.value;
    console.log(userData); 
    para.textContent += "\n" + userData;
})

buttonCancel.addEventListener("click", () => {
    console.log(userData); 
    para.textContent = ""
})

