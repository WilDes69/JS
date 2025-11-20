const taskInput = document.getElementById("taskInput");
const DateInput = document.getElementById("datetimeinput");
const addBTN = document.getElementById("add-btn");
const taskList = document.getElementById("tasklist");
const filterSelect = document.getElementById("filterSelect");
const MarkAllCompleteBtn = document.getElementById("markAllComplete");
const clearAll = document.getElementById("ClearAll");
const themeSelect = document.getElementById("themeSelect");
const imginput = document.getElementById("imageInput");


let tasks = [];
function addTask(){
    const taskText = taskInput.value.trim();
    const deadline = new Date(DateInput.value).toISOString();
    if(taskText!==""){
        const task = {
            id: Date.now().toString(), text: taskText, deadline: deadline, completed: false,
        };
        tasks.push(task);
        saveTaskToLocalStorage();
        renderTask();
        taskInput.value = "";
        DateInput.value = "";
        
    }
}

function saveTaskToLocalStorage(){
    localStorage.setItem('tasks', JSON.stringify(tasks));
    
}

function filterTask(){
    const selectedFilter = filterSelect.value;
    let filteredTasks = tasks;
    if(selectedFilter === 'completed'){
        filteredTasks = tasks.filter((task)=>task.completed);

    }
    else if(selectedFilter === 'pending'){
        filteredTasks= tasks.filter((task) => !task.completed)
    }
    return filteredTasks;
}

function renderTask(){
    const filteredTasks = filterTask();

    taskList.innerHTML = ``;
    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.innerHTML = `
        <span class="task-text">${task.text}</span>
        <span class="space"></span>
        <span class="deadline">${new Date(task.deadline).toLocaleString('en-US', {hour12:false})}</span>
        <div class="task-actions">
            <button class="toggle-btn">${task.completed?'Undo':'Done'}</button>
            <button class="delete-btn">Delete</button>
        </div>
        
        `;
        li.querySelector('.delete-btn').addEventListener("click", () => {Delete(task.id)});
        li.querySelector('.toggle-btn').addEventListener("click", () => {DoneToggle(task.id)});
        if(task.completed){
            li.classList.add('completed');
        }
        taskList.appendChild(li);
    });
}

function DoneToggle(taskId){
    tasks = tasks.map((task) => task.id === taskId?{...task, completed: !task.completed}: task);
    saveTaskToLocalStorage();
    renderTask();
}

function Delete(taskId){
    tasks = tasks.filter((task)=>task.id !==taskId);
    saveTaskToLocalStorage();
    renderTask();
    
}
addBTN.addEventListener("click", addTask);

