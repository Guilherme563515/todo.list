const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
function saveTasks(){ localStorage.setItem("tasks", JSON.stringify(tasks)); }
function renderTasks(){
  taskList.innerHTML="";
  tasks.forEach((task,index)=>{
    const li=document.createElement("li");
    li.className=task.completed?"completed":"";
    li.innerHTML=`<span>${task.text}</span>
      <div class="actions">
        <button onclick="toggleTask(${index})">${task.completed?"Desfazer":"Concluir"}</button>
        <button onclick="editTask(${index})">Editar</button>
        <button onclick="deleteTask(${index})">Excluir</button>
      </div>`;
    taskList.appendChild(li);
  });
  saveTasks();
}
taskForm.addEventListener("submit",(e)=>{
  e.preventDefault();
  const text=taskInput.value.trim();
  if(text){ tasks.push({id:Date.now(),text,completed:false}); taskInput.value=""; renderTasks(); }
});
function toggleTask(i){ tasks[i].completed=!tasks[i].completed; renderTasks(); }
function editTask(i){ const newText=prompt("Editar tarefa:",tasks[i].text); if(newText&&newText.trim()!==""){ tasks[i].text=newText.trim(); renderTasks(); }}
function deleteTask(i){ tasks.splice(i,1); renderTasks(); }
renderTasks();