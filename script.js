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
    li.textContent = text;

    if (done) {
        li.classList.add("done");
    }

    li.addEventListener("click", function () {
        li.classList.toggle("done");
        saveTasks();
        updateCounter();
    });

    li.addEventListener("contextmenu", function (e) {
        e.preventDefault();
        li.remove();
        saveTasks();
        updateCounter();
    });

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




