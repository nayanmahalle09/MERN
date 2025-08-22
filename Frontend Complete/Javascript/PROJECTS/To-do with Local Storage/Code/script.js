document.addEventListener("DOMContentLoaded",()=>{
  const todoInput=document.getElementById("todo-input");
const addTaskButton=document.getElementById("add-task-btn");
const todoList=document.getElementById("todo-list");

let tasks=JSON.parse(localStorage.getItem("tasks")) || [];//"Try to get tasks from localStorage. But if it’s null, use an empty array instead."

//Because for each can work for null array but not the value of null which will be there if we dont write empty array

tasks.forEach((task)=>renderTask(task));//Takes each tasks in the task parameter of the arrow function and stores it
addTaskButton.addEventListener("click",()=>{
  const taskText=todoInput.value.trim();//input field will be trimmed w
  if(taskText==="") return; //If empty return nothing

  const newTask={
    id:Date.now(),    //gets new id on date everytime
    text: taskText,   //taskText varibale gets assigned here means acutally input value
    completed:false,

  };

  
  tasks.push(newTask);  //Oject gets in array at index 0
  saveTasks();
  renderTask(newTask);
  todoInput.value="";   //Again the input is cleared for new tasks
  console.log(tasks);

});

function renderTask(task){
  // console.log(task.text);
  const li=document.createElement("li");
  li.setAttribute("data-id",task.id);
  if(task.completed) li.classList.add("completed");
  li.innerHTML=`
  <span> ${task.text} </span>
  <button> delete </button>`

  li.addEventListener("click",(event)=>{
    if(event.target.tagName === "BUTTON" ) return;
    task.completed = !task.completed;//this line changes value of false to true and true to false in the browser or local storage
    li.classList.toggle("completed");//this is used in css not related to the object property completed:false it only removes class name if the completed is allready there not object.
    saveTasks();
  });


  li.querySelector("button").addEventListener("click",(event2)=>{
    event2.stopPropagation();
    tasks=tasks.filter((t)=>{
       return t.id !== task.id
    });

    li.remove();
    saveTasks();
  })


  todoList.appendChild(li);
}

function saveTasks(){ //this saves the task to local storage local storage accepts in form of sting only but we provided array so used stringify to convert array into string
  localStorage.setItem("tasks",JSON.stringify(tasks));
}
})