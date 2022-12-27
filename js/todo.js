const toDoForm = document.querySelector("#todo-form");
const toDoInput = toDoForm.querySelector("input");
const toDoList = document.querySelector("#todo-list");
let toDos =  [];

const TODO_KEY = "toDos";

function saveToDo(){
    localStorage.setItem(TODO_KEY, JSON.stringify(toDos));
}


function deleteToDo(e){
    const li = e.target.parentElement;
    li.remove();
    toDos = toDos.filter(toDo => toDo.id !== Number(li.id));
    saveToDo(toDos);
}

function paintToDo(newToDo){
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.innerText = newToDo.text;
    const button = document.createElement("button");
    button.innerText = "❌";
    button.addEventListener("click", deleteToDo);
    li.appendChild(span);
    li.appendChild(button);
    toDoList.appendChild(li);
    li.id = newToDo.id;
}

function handleTodoSubmit(e){
    e.preventDefault();
    const newToDo = toDoInput.value;
    toDoInput.value = ""
    const newToDoObj = {
        text : newToDo,
        id : Date.now(),
    }
    toDos.push(newToDoObj);
    paintToDo(newToDo);
    saveToDo(newToDo);
}
toDoForm.addEventListener("submit", handleTodoSubmit);

const saveToDos = localStorage.getItem(TODO_KEY);
const parseToDo = JSON.parse(saveToDos);

if(saveToDos !== null){
    toDos = parseToDo;
    parseToDo.forEach(paintToDo);
}