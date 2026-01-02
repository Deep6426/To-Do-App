const addButton = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");


// Load tasks when page loads
window.onload = function () {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTasks.forEach(task => createTask(task.text, task.done));
    updateCounter();
};

addButton.addEventListener("click", function () {
    if (taskInput.value === "") {
        alert("Please enter a task");
        return;
    }

    createTask(taskInput.value, false);
    saveTasks();
    updateCounter();
    taskInput.value = "";
});

function createTask(text, done) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.style.border = "none";
    deleteBtn.style.background = "transparent";
    deleteBtn.style.cursor = "pointer";

    if (done) {
        li.classList.add("done");
    }

    span.addEventListener("click", function () {
        li.classList.toggle("done");
        saveTasks();
        updateCounter();
    });

    deleteBtn.addEventListener("click", function () {
        li.remove();
        saveTasks();
        updateCounter();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}


function saveTasks() {
    const tasks = [];
    document.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: li.textContent,
            done: li.classList.contains("done")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function updateCounter() {
    const totalTasks = document.querySelectorAll("li").length;
    const completedTasks = document.querySelectorAll("li.done").length;
    const pendingTasks = totalTasks - completedTasks;

    taskCounter.textContent = `Tasks left: ${pendingTasks}`;
}









