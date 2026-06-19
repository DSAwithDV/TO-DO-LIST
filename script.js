let tasks= JSON.parse(localStorage.getItem("tasks"))||[];
/*ye tasks bnaya shyru me ye strings hoyte h but json.parse inge string bnaadeta h*/
let addBtn=document.getElementById("addBtn");
let taskInput=document.getElementById("taskInput");
let taskList=document.getElementById("taskList");
/*for save tasks asa strings*/
function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks));}

/*function render task means representing in screen sabse pehle vali taskList ko khali kr*/
function renderTasks(){
taskList.innerHTML="";/*Kyuki poore <ul> ke andar ke elements hata rahe hain.*/
for(let i=0;i<tasks.length;i++){
let li = document.createElement("li");
li.innerText=tasks[i];

let deleteBtn = document.createElement("button");
deleteBtn.innerText = "❌";

deleteBtn.addEventListener("click",function(){
 tasks.splice(i,1);/*  i mtlb jahase start krna h poor 1jise deleyte krna h */

            saveTasks();

            renderTasks();

});
li.appendChild(deleteBtn);
taskList.appendChild(li);

}
}


addBtn.addEventListener("click",function(){
let task = taskInput.value;
if(task===""){
 alert("Please enter a task");
 return;

}
tasks.push(task);
saveTasks();
renderTasks();
taskInput.value="";/* agr ye nhi lagye ge to hmesha bhari hi rhegi pehel ke element se*/




});
renderTasks();
