let input = document.getElementById("todoInput");
let addBtn = document.getElementById("addBtn");
let list = document.getElementById("todoList");
let count = document.getElementById("count");

function addCount(){
count.textContent = list.children.length;
}

function addTodo(){
let value = input.value.trim();
if (value === "") return;

let li = document.createElement("li");
li.textContent = value;

let btn = document.createElement("button");
btn.textContent = "x";
btn.onclick = function (){
    list.removeChild(li);
    addCount();
};

li.appendChild(btn);
list.appendChild(li);
input.value = "";
addCount();
}

addBtn.addEventListener("click", addTodo);
input.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTodo();
    }
});

function reset(){
    msg = confirm('모든 항목을 삭제하시겠습니까?');
    if(msg == true){
        location.reload();
    }
}