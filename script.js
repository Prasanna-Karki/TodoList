const text=document.getElementById("text");
const taskBtn=document.getElementById("task-btn");
const taskList=document.getElementById("tasks")
const clearBtn=document.getElementById("clear-btn")
const empty=document.getElementById("noTask")
let taskNumber=document.getElementById("taskNumber");
let completedTask=document.getElementById("completedTask");
const allFilter=document.getElementById("all");
const pendingFilter=document.getElementById("Pending")

let tasks=[]
let count=0;
let countComplete=0;
function showTask()
{
    empty.style.display='none';
    const taskobj=tasks[tasks.length-1]
    const list=document.createElement('li');
    const checkbox=document.createElement('input')
    checkbox.type='checkbox'
    const button=document.createElement('button')
    button.textContent="Delete"

    const left=document.createElement('div')
    left.className='Left';
    left.appendChild(checkbox);
    const taskText = document.createElement('span');
    taskText.textContent = taskobj.text;
    left.appendChild(taskText);
    // const breakk=document.createElement('br');
    // left.appendChild(breakk);

    const right=document.createElement('div');
    right.className='Right';
    right.appendChild(button);
    list.append(left,right);

    list.className="lists"
    taskList.appendChild(list);

    //To mark checked
    checkbox.addEventListener('change',()=>{
        if(checkbox.checked)
        {
            const index = tasks.indexOf(taskobj);
            tasks[index].completed=true;
            // console.log(tasks[index].text+"Is completed")
            list.style.textDecoration="line-through";
            list.style.color="gray"
            complete();
        }
        else{
            const index = tasks.indexOf(taskobj);
            tasks[index].completed=false;
            list.style.textDecoration="none";
            list.style.color="black"
            notcomplete();
        }
    })
    
    //Deletion
    button.addEventListener('click', () => {
        taskList.removeChild(list);  // remove this li from DOM
        const index = tasks.indexOf(taskobj);
        count--;
        taskNumber.innerHTML="Tasks : "+count;
        if(tasks[index].completed==true){
            countComplete--;
            completedTask.innerHTML=("Completed : "+countComplete);
        }
        if(index > -1) tasks.splice(index,1);  // remove from array
        // console.log(tasks);
        if(tasks.length==0)
        {
        empty.style.display="block";
        }
        
    });
    

    
}

function complete()
{
    countComplete++;
    completedTask.innerHTML=("Completed : "+countComplete);
}
function notcomplete()
{
    countComplete--;
    completedTask.innerHTML=("Completed : "+countComplete);
}

function taskNumberr()
{
    if(tasks.length===0)
    {
        taskNumber.innerHTML="Tasks : "+0;
    }
    count++;
    taskNumber.innerHTML="Tasks : "+count;
}

function insert()
{   const textdata=text.value
    if(!textdata)
    {
        return;
    }
    const data={
        text:textdata,//passing 1st object
        completed:false
    }
    
    tasks.push(data);    
    tasks.forEach(task=>console.log(task))
    text.value="";
    taskNumberr();
    allfilter();
}

function allfilter(){
    allFilter.style.backgroundColor="#111827";
    allFilter.style.color="white"
    showTask();
}

taskBtn.addEventListener('click',insert)
clearBtn.addEventListener('click',()=>
    {
        tasks=[];
        taskList.innerHTML=""
        
        empty.style.display="block";
        taskNumber.innerHTML="Tasks : "+0;
        count=0;
        countComplete=0;
        completedTask.innerHTML=("Completed : "+countComplete);
    })
allFilter.addEventListener('click',allfilter)