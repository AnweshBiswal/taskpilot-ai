"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


export default function WeeklyChart({
  tasks = [],
}: {
  tasks:any[];
}) {


const days = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
];


const data = days.map((day,index)=>{

  const count = tasks.filter((task)=>{

    if(!task.completedAt)
      return false;


    const date = new Date(task.completedAt);

    return date.getDay() === index;

  }).length;


  return {
    day,
    completed:count
  };

});


console.log(data);


return (

<div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6">


<h2 className="text-xl font-semibold mb-6">
Weekly Productivity
</h2>


<div style={{ width: "100%", height: 300 }}>

<ResponsiveContainer width="100%" height="100%">
<BarChart data={data}>


<XAxis dataKey="day"/>

<YAxis/>


<Tooltip/>


<Bar
dataKey="completed"
fill="#8884d8"
/>


</BarChart>


</ResponsiveContainer>


</div>


</div>

);

}