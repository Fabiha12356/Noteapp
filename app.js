
let input = document.querySelector("#input");
let addBtn = document.querySelector("#addBtn");

console.log(input);
console.log(addBtn);


    let div = document.createElement("div");
document.body.append(div);
div.className = "import"

addBtn.addEventListener("click" , () =>{



let inner_div = document.createElement("div");
div.append(inner_div)
inner_div.className = "cards"

let h3 = document.createElement("h3");
h3.innerHTML = input.value

inner_div.append(h3);
let editBtn = document.createElement("button");
editBtn.innerHTML = "edit"

let delBtn = document.createElement("button")
delBtn.innerHTML = "delte"

inner_div.append(editBtn);
inner_div.append(delBtn);
input.value = "";

editBtn.className = "buttons"
delBtn.className = "buttons , del_btn "


editBtn.addEventListener("click" , () =>{
    console.log("click");
    console.log(h3.innerHTML)
    let update = prompt("enter the new task" , h3.innerHTML)
    console.log(update);
    h3.innerHTML = update;
    input.value = "";
})


delBtn.addEventListener("click" , () =>{
    console.log("lcikc");
    inner_div.remove();
    input.value = "";
})


})
