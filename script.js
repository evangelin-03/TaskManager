let tasks= JSON.parse(localStorage.getItem("tasks")) ||  [];
const input= document.getElementById("taskInput");
const addBtn=document.getElementById("addBtn");
const taskList= document.getElementById("taskList");

addBtn.addEventListener("click", function (){

    const taskText = input.value;
    const task ={
        text : taskText,
        completed: false
    };
    
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
    input.value = "";

});

function renderTasks(filter = 'all'){
    

    taskList.innerHTML = "";
    tasks.forEach(function(task, index){
        if(
            filter === "completed" && !task.completed ||
            filter ==="pending" && task.completed
        ){
            return;
        }
        
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent= task.text;
        li.appendChild(span);
        
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent ="Delete";
        li.appendChild(deleteBtn);

        deleteBtn.addEventListener("click", function(event){
            event.stopPropagation();
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            renderTasks();

        });
        if(task.completed){
            li.classList.add("completed");
        }
        li.addEventListener("click", function(){
            tasks[index].completed =!tasks[index].completed;
            localStorage.setItem("tasks", JSON.stringify(tasks));
            renderTasks(filter);
        });
        taskList.appendChild(li);

    });
}

const filterButtons = document.querySelectorAll("[data-filter]");
filterButtons.forEach(function(button){
    button.addEventListener("click", function(){
        const filter=button.dataset.filter;
        renderTasks(filter);
    });
    renderTasks();
});

