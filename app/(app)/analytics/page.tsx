"use client";

import AuthGuard from "@/components/AuthGuard";
import WeeklyChart from "@/components/dashboard/WeeklyChart";
import { getTasks } from "@/lib/tasks";
import { useEffect, useState } from "react";
import { Task } from "@/types/task";
export default function AnalyticsPage() {

const [tasks,setTasks] = useState<Task[]>([]);
const [aiInsight,setAiInsight] = useState("");

useEffect(()=>{


async function loadTasks(){


const data = await getTasks();

setTasks(data);


}


loadTasks();


},[]);

const completedTasks = tasks.filter(
  (task) => task.completed
).length;
const totalTasks = tasks.length;
const pendingTasks = tasks.filter(
  (task) => !task.completed
).length;

const executionScore =
  totalTasks === 0
    ? 0
    : Math.round((completedTasks / totalTasks) * 100);
    const today = new Date();

const completedThisWeek = tasks.filter((task) => {
  if (!task.completedAt) return false;

  const completedDate = new Date(task.completedAt);

  const difference =
    today.getTime() - completedDate.getTime();

  const days =
    difference / (1000 * 60 * 60 * 24);

  return days <= 7;
}).length;


const productivityTrend =
  totalTasks === 0
  ? 0
  : Math.round(
      (completedThisWeek / totalTasks) * 100
    );
  return (

<AuthGuard>

<main className="min-h-screen bg-black text-white px-6 py-10">

      <div className="mx-auto max-w-6xl">

        <h1 className="text-4xl font-bold">
          Analytics
        </h1>

        <p className="mt-2 text-zinc-400">
          AI insights about your execution performance
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-4">

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-zinc-400">
              Goals Completed
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              {completedTasks}
            </h2>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-zinc-400">
              Execution Score
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              {executionScore}%
            </h2>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-zinc-400">
              Productivity Trend
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              +{productivityTrend}%
            </h2>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">

            <p className="text-zinc-400">
              Pending Tasks
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              {pendingTasks}
            </h2>

        </div>

  </div>

            <div className="mt-10">
                <WeeklyChart tasks={tasks}/>
            </div>
        <section className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8">

  <h2 className="text-2xl font-semibold">
    AI Insight
  </h2>

  <p className="mt-4 text-zinc-300">

  {completedThisWeek === 0
    ? "No completed tasks this week yet. Start completing tasks to build execution momentum."
    : `You completed ${completedThisWeek} task${
        completedThisWeek > 1 ? "s" : ""
      } this week. Your execution score is ${executionScore}%. Keep building consistency by completing priority tasks regularly.`}

</p>

</section>

      </div>
      

    </main>

</AuthGuard>

);
}