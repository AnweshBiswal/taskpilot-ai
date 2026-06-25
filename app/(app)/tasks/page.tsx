"use client";

import AuthGuard from "@/components/AuthGuard";
import { useEffect, useState } from "react";
import { getTasks, addTask, completeTask } from "@/lib/tasks";
import { Task } from "@/types/task";


export default function TasksPage() {


const [tasks,setTasks] = useState<Task[]>([]);

const [newTask,setNewTask] = useState("");



useEffect(()=>{


async function loadTasks(){


const data = await getTasks();

setTasks(data);


}


loadTasks();


},[]);




async function handleComplete(id:string){


await completeTask(id);


const updated =
await getTasks();


setTasks(updated);


}





async function handleAddTask(){


if(!newTask.trim()) return;



await addTask(newTask);



const updated =
await getTasks();


setTasks(updated);



setNewTask("");


}




return (

<AuthGuard>

<main className="min-h-screen bg-black text-white px-6 py-10">


<div className="mx-auto max-w-4xl">


<h1 className="text-4xl font-bold">
Tasks
</h1>



<p className="mt-2 text-zinc-400">
Track your daily execution
</p>



<div className="mt-6 flex gap-3">


<input

value={newTask}

onChange={(e)=>setNewTask(e.target.value)}

placeholder="Enter a new task"

className="flex-1 rounded-lg bg-white/10 px-4 py-2 text-white"

/>



<button

onClick={handleAddTask}

className="rounded-lg bg-white px-4 py-2 text-black"

>

Add Task

</button>


</div>




<div className="mt-8 space-y-4">


{tasks.map((task)=>


<div

key={task.id}

className="rounded-xl border border-white/10 bg-white/5 p-5"

>


<h2 className="text-xl font-semibold">

{task.title}

</h2>



<p className="mt-2 text-zinc-400">

Status:
{task.completed ? " Completed" : " Pending"}

</p>




{!task.completed && (

<button

onClick={()=>handleComplete(task.id)}

className="mt-4 rounded-lg bg-white px-4 py-2 text-black"

>

Complete

</button>

)}



</div>


)}



</div>


</div>


</main>

</AuthGuard>

);


}