let todos = [];

function add() {
    let taskInput = document.getElementById("task");
    let task = taskInput.value;
    if (task === "") return;
    todos.push(task);
    taskInput.value = "";
    show();
}

function remove() {
    let id = this.getAttribute("id");
    todos.splice(id, 1);
    show();
}

function show() {
    let html = "";
    for (let i = 0; i < todos.length; i++) {
        html += `
            <div class="flex items-center justify-between bg-white px-4 py-1 rounded-lg mb-2 shadow">
                <span class="text-gray-800">${todos[i]}</span>
                <button class="remove bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600" id="${i}">Delete</button>
            </div>
        `;
    }
    document.getElementById("todos").innerHTML = html;
    let buttons = document.getElementsByClassName("remove");
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener("click", remove);
    }
}

document.getElementById("add").addEventListener("click", add);
