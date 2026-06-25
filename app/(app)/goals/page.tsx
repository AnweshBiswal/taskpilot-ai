"use client";
import { mission } from "@/lib/mission";
import { useState } from "react";
import { Sparkles } from "lucide-react";


export default function GoalsPage() {

  const [goal, setGoal] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);



  async function generatePlan() {

    setLoading(true);


    const response = await fetch("/api/plan", {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },


      body: JSON.stringify({
        goal,
      }),

    });


    const data = await response.json();


    localStorage.setItem("goal", data.goal);
    const formattedTasks = data.tasks.map((task:any)=>({
  id: Date.now().toString() + Math.random(),
  title:
    typeof task === "object"
    ? task.task
    : task,
  completed:false,
  createdAt:new Date().toISOString()
}));

localStorage.setItem(
  "tasks",
  JSON.stringify(formattedTasks)
);
localStorage.setItem("risk", data.risk);
localStorage.setItem("recommendation", data.recommendation);
setResult(data);

    setLoading(false);

  }



  return (

    <main className="min-h-screen bg-black text-white px-6 py-20">


      <div className="mx-auto max-w-3xl">


        <div className="flex items-center gap-2 text-indigo-400">

          <Sparkles size={20}/>

          <span>
            AI Goal Planner
          </span>

        </div>



        <h1 className="mt-6 text-5xl font-bold">

          Tell me your goals.

        </h1>



        <p className="mt-4 text-zinc-400">

          TaskPilot AI will convert them into an execution plan.

        </p>



        <textarea

          value={goal}

          onChange={(e)=>setGoal(e.target.value)}

          placeholder="Example: DBMS assignment due Tuesday, aptitude test Friday..."

          className="mt-10 h-48 w-full rounded-2xl border border-white/10 bg-white/5 p-6 text-white outline-none"

        />



        <button

          onClick={generatePlan}

          disabled={loading}

          className="mt-6 rounded-xl bg-white px-8 py-3 font-medium text-black"

        >

          {loading ? "Thinking..." : "Generate AI Plan"}

        </button>



        {result && (

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">


            <h2 className="text-xl font-semibold">
              AI Response
            </h2>


            <div className="mt-6 space-y-6">

  <div>
    <h3 className="font-semibold text-indigo-400">
      Goal
    </h3>

    <p className="mt-2">
      {result.goal}
    </p>
  </div>


  <div>
    <h3 className="font-semibold text-indigo-400">
      Tasks
    </h3>

    <ul className="mt-2 space-y-2">
  {result.tasks?.map((task:any,index:number)=>(
  <li key={index}>
    • {
      typeof task === "object"
      ? task.task
      : task
    }
  </li>
))}
</ul>
  </div>


  <div>
    <h3 className="font-semibold text-indigo-400">
      Priority
    </h3>

    <ul className="mt-2 space-y-2">
      {result.priority?.map((item:any,index:number)=>(
  <li key={index}>
    #{index + 1} {
      typeof item === "object"
      ? JSON.stringify(item)
      : item
    }
  </li>
))}
    </ul>
  </div>


  <div>
  <h3 className="font-semibold text-indigo-400">
    Schedule
  </h3>

  <ul className="mt-2 space-y-2">
    {result.schedule?.map((item:any,index:number)=>(
      <li key={index}>
        📅 {
          typeof item === "object"
          ? `${item.time} - ${item.activity}`
          : item
        }
      </li>
    ))}
  </ul>
</div>


  <div>
    <h3 className="font-semibold text-yellow-400">
      Risk
    </h3>

    <p className="mt-2">
      {result.risk}
    </p>
  </div>


  <div>
    <h3 className="font-semibold text-purple-400">
      AI Recommendation
    </h3>

    <p className="mt-2">
      {result.recommendation}
    </p>
  </div>

</div>


          </div>

        )}



      </div>


    </main>

  );

}