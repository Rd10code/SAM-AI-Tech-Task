const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

loadTasks();

function addTask() {
    if(taskInput.value.trim() === "") return;

    const task = {
        text: taskInput.value,
        completed: false
    };

    saveTask(task);
    renderTask(task);

    taskInput.value = "";
}

function renderTask(task){

    const li = document.createElement("li");

    if(task.completed){
        li.classList.add("completed");
    }

    li.innerHTML = `
        <span>${task.text}</span>
        <button class="delete-btn">Delete</button>
    `;

    li.querySelector("span").addEventListener("click", () => {
        li.classList.toggle("completed");
        updateTasks();
    });

    li.querySelector(".delete-btn").addEventListener("click", () => {
        li.remove();
        updateTasks();
    });

    taskList.appendChild(li);
}

function saveTask(task){
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks(){
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => renderTask(task));
}

function updateTasks(){

    const tasks = [];

    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").innerText,
            completed: li.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}