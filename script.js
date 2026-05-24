let taskList = document.getElementById("taskList");

window.onload = function(){

    let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach(task => {
        createTask(task.text, task.completed);
    });

}

function addTask(){

    let input = document.getElementById("taskInput");

    if(input.value.trim() === ""){
        alert("Please enter a task");
        return;
    }

    createTask(input.value,false);

    saveTasks();

    input.value = "";

}

function createTask(taskText,completed){

    let li = document.createElement("li");

    let span = document.createElement("span");

    span.innerText = taskText;

    span.classList.add("task-text");

    if(completed){
        span.classList.add("completed");
    }

    span.onclick = function(){

        span.classList.toggle("completed");

        saveTasks();

    }

    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.classList.add("delete-btn");

    deleteBtn.onclick = function(){

        li.remove();

        saveTasks();

    }

    li.appendChild(span);

    li.appendChild(deleteBtn);

    taskList.appendChild(li);

}

function saveTasks(){

    let tasks = [];

    document.querySelectorAll("li").forEach(li => {

        tasks.push({

            text: li.querySelector("span").innerText,

            completed: li.querySelector("span").classList.contains("completed")

        });

    });

    localStorage.setItem("tasks",JSON.stringify(tasks));

}