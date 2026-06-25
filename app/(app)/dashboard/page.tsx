"use client";

import AuthGuard from "@/components/AuthGuard";
import { useEffect, useState } from "react";
import { getTasks } from "@/lib/tasks";

import BehaviorScore from "@/components/dashboard/BehaviorScore";
import FutureYou from "@/components/dashboard/FutureYou";
import AgentStatus from "@/components/dashboard/AgentStatus";
import MissionControl from "@/components/dashboard/MissionControl";

import {
  Brain,
  CheckCircle,
  Clock,
  Target,
} from "lucide-react";


export default function Dashboard() {


const [goal,setGoal] = useState("No Goal Yet");

const [progress,setProgress] = useState(0);

const [recommendation,setRecommendation] = useState("");

const [risk,setRisk] = useState("Unknown");

const [aiStatus,setAiStatus] = useState("Offline");


const [dashboardAI,setDashboardAI] = useState<any>(null);



useEffect(() => {

async function loadDashboard() {

const savedGoal = localStorage.getItem("goal");

if (savedGoal) {
setGoal(savedGoal);
}

const tasks = await getTasks();

const completed = tasks.filter((task) => task.completed).length;

const total = tasks.length;

const pending = tasks.filter((task) => !task.completed).length;

const percentage =
total === 0 ? 0 : Math.round((completed / total) * 100);

setProgress(percentage);

// TEMP: skip AI API if not ready yet
setRecommendation(
percentage >= 80
  ? "Great execution. Keep finishing strong."
  : percentage >= 40
  ? "Good progress. Stay consistent."
  : "Start with your first high priority task."
);

setRisk(
percentage >= 80 ? "Low" : percentage >= 40 ? "Medium" : "High"
);

setAiStatus("Active");

}

loadDashboard();

}, []);


return (

<AuthGuard>

<main className="min-h-screen bg-black text-white px-6 py-10">

<div className="mx-auto w-full max-w-7xl">


<h1 className="text-4xl font-bold">
Mission Control
</h1>


<p className="mt-2 text-zinc-400">
Your AI execution cockpit
</p>



<section className="mt-10 grid gap-6 md:grid-cols-4">


<Card

icon={<Target />}

title="Current Goal"

value={goal}

/>



<Card

icon={<Clock />}

title="Deadline Risk"

value={risk}

/>



<Card

icon={<CheckCircle />}

title="Progress"

value={`${progress}%`}

/>



<Card

icon={<Brain />}

title="AI Status"

value={aiStatus}

/>



</section>




<div className="mt-10 grid gap-6 lg:grid-cols-2">


<MissionControl />


<FutureYou />


</div>




<div className="mt-10">

<AgentStatus />


<div className="mt-10">

<BehaviorScore />

</div>


</div>





<section className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-8">


<h2 className="text-2xl font-semibold">

AI Recommendation

</h2>



<p className="mt-4 text-zinc-300">


{recommendation || 
"Analyzing your productivity..."}



</p>


</section>



</div>


</main>

</AuthGuard>

);

}





function Card({

icon,

title,

value,

}:{

icon:React.ReactNode;

title:string;

value:string;

}){


return (

<div className="rounded-2xl border border-white/10 bg-white/5 p-5">


<div className="text-indigo-400">

{icon}

</div>



<p className="mt-4 text-sm text-zinc-400">

{title}

</p>



<h3 className="mt-2 text-xl font-semibold">

{value}

</h3>



</div>

);


}