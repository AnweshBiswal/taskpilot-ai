"use client";

import { useEffect, useState } from "react";
import {
  Target,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

export default function MissionControl() {
    const [goal, setGoal] = useState("No Goal Yet");
const [risk, setRisk] = useState("Unknown");
const [tasks, setTasks] = useState<any[]>([]);

useEffect(() => {
  const savedGoal = localStorage.getItem("goal");
  const savedRisk = localStorage.getItem("risk");
  const savedTasks = localStorage.getItem("tasks");

  if (savedGoal) setGoal(savedGoal);
  if (savedRisk) setRisk(savedRisk);

  if (savedTasks) {

  const parsedTasks = JSON.parse(savedTasks);

  setTasks(parsedTasks);

}
}, []);
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-zinc-400">
            Current Goal
          </p>

          <h2 className="mt-2 text-2xl font-bold">
            {goal}
          </h2>

        </div>

        <Target className="text-indigo-400" />

      </div>


      <div className="mt-8 grid gap-4 md:grid-cols-3">

        <div className="rounded-xl bg-black/30 p-4">

          <div className="flex items-center gap-2">
            <AlertTriangle size={16} />
            <span className="text-sm">
              Risk
            </span>
          </div>

          <p className="mt-2 text-xl font-semibold">
            {risk}
          </p>

        </div>


        <div className="rounded-xl bg-black/30 p-4">

          <div className="flex items-center gap-2">
            <TrendingUp size={16} />
            <span className="text-sm">
              Completion Prediction
            </span>
          </div>

          <p className="mt-2 text-xl font-semibold">
            87%
          </p>

        </div>


        <div className="rounded-xl bg-black/30 p-4">

          <div className="flex items-center gap-2">
            <ArrowRight size={16} />
            <span className="text-sm">
              Next Action
            </span>
          </div>

          <p className="mt-2 text-xl font-semibold">
            {tasks[0]?.title || "Waiting for AI plan"}
          </p>

        </div>

      </div>

    </div>
  );
}