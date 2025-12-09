// const taskInput = document.getElementById("taskInput");
// const addBtn = document.getElementById("addBtn");
// const todoList = document.getElementById("todoList");
// const errorMsg = document.getElementById("errorMsg");

// function addTask() {
//     const taskText = taskInput.value.trim();

//     if (taskText === "") {
//         errorMsg.textContent = "Task cannot be empty";
//         return;
//     }

//     errorMsg.textContent = ""; 
//     taskInput.value = ""; 

//     const li = document.createElement("li");

//     const span = document.createElement("span");
//     span.textContent = taskText;

//     const editBtn = document.createElement("button");
//     editBtn.textContent = "EDIT";
//     editBtn.style.marginLeft = "10px";

//     const delBtn = document.createElement("button");
//     delBtn.textContent = "DELETE";
//     delBtn.style.marginLeft = "5px";

//     editBtn.addEventListener("click", (e) => {
//         if (editBtn.textContent === "EDIT") {
//             const input = document.createElement("input");
//             input.type = "text";
//             input.value = span.textContent;
//             li.replaceChild(input, span);
//             editBtn.textContent = ""; 
//             span = input; 
//         } else {
//             const newText = span.value.trim();
//             if (newText === "") {
//                 errorMsg.textContent = "Task cannot be empty";
//                 return;
//             }

//             errorMsg.textContent = "";

//             const newSpan = document.createElement("span");
//             newSpan.textContent = newText;
//             li.replaceChild(newSpan, span);
//             span = newSpan;
//             editBtn.textContent = "";
//         }
//     });

//     delBtn.addEventListener("click", () => {
//         li.remove();
//     });

//     li.appendChild(span);
//     li.appendChild(editBtn);
//     li.appendChild(delBtn);
//     todoList.appendChild(li);
// }

// addBtn.addEventListener("click", addTask);

// taskInput.addEventListener("keydown", (e) => {
//     if (e.key === "Enter") {
//         addTask();
//     }
// });





const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const errorMsg = document.getElementById("errorMsg");
const todoList = document.getElementById("todoList");



function saveTodos() {
    const todos = [];
    document.querySelectorAll("#todoList li span").forEach(span => {
        todos.push(span.textContent);
    });
    localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos() {
    const saved = JSON.parse(localStorage.getItem("todos")) || [];
    saved.forEach(task => {
        createTaskElement(task);
    });
}




function createTaskElement(taskText) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.innerText = taskText;

    const editBtn = document.createElement("button");
    editBtn.innerText = " Edit";
    editBtn.classList.add("edit-btn");

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = " Delete";
    deleteBtn.classList.add("delete-btn");


    editBtn.addEventListener("click", () => {
        if (editBtn.innerText === "Save") {
            span.innerText = inputBox.value;
            li.replaceChild(span, inputBox);
            editBtn.innerText = " Edit";
            saveTodos();  
            return;
        }

        const inputBox = document.createElement("input");
        inputBox.type = "text";
        inputBox.value = span.innerText;

        li.replaceChild(inputBox, span);
        editBtn.innerText = " Save";
    });


    deleteBtn.addEventListener("click", () => {
        li.remove();
        saveTodos(); 
    });


    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    todoList.appendChild(li);
}



function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        errorMsg.textContent = "Task cannot be empty";
        return;
    }

    errorMsg.textContent = "";

    createTaskElement(taskText);
    saveTodos(); 

    taskInput.value = "";
}



addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});


loadTodos();
