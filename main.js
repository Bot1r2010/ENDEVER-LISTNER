const elForm = document.querySelector("#form");
const elAddBtn = document.querySelector("#addBtn");
const elInput = document.querySelector("#todoInput");
const elList = document.querySelector("#todoList");
const elMessage = document.querySelector("#message");

let todos = [];

elForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const inputValue = elInput.value.trim();

    if (!inputValue) {
        elMessage.textContent = "Iltimos, vazifani kiriting.";
        return;
    }

    elMessage.textContent = "";
    const todo = {
        inputValue: inputValue,
        date: new Date().toLocaleDateString(),
        completed: false,
    };

    todos.push(todo);
    showTodos(todos);
    elForm.reset();
});

function showTodos(todos) {
    elList.innerHTML = "";
    const html = todos.map((todo, index) => `
        <div class="todo-item ${todo.completed ? 'completed' : ''}">
            <div class="todo-left">
                <span class="todo-icon">📆</span>
                <span class="todo-text">${todo.date} - ${todo.inputValue}</span>
            </div>
            <div class="todo-right">
                <button class="todo-action" onclick="toggleComplete(${index})">✅</button>
                <button class="todo-action" onclick="editTodo(${index})">✍️</button>
                <button class="todo-action" onclick="deleteTodo(${index})">🗑️</button>
            </div>
        </div>
    `).join("");
    elList.innerHTML = html;
}

function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    showTodos(todos);
}


function editTodo(id) {
    const editTodos = todos.map((item, i) => {
        if(i === id) {
            return {
                ...item,
                inputValue: prompt("edit todo", item.inputValue),
            };
        }else {
            return item;
        }
    });

    todos = editTodos;
    showTodos(todos);
}



function deleteTodo(index) {
    todos.splice(index, 1);
    showTodos(todos);
}

