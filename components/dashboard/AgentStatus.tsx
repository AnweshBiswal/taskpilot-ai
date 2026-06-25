import { Brain, CheckCircle2, Clock3, Sparkles } from "lucide-react";


const agents = [
  {
    name: "Goal Understanding Agent",
    status: "Complete",
    icon: Brain,
  },
  {
    name: "Task Decomposition Agent",
    status: "Complete",
    icon: CheckCircle2,
  },
  {
    name: "Priority Intelligence Agent",
    status: "Running",
    icon: Sparkles,
  },
  {
    name: "Smart Scheduling Agent",
    status: "Waiting",
    icon: Clock3,
  },
];


export default function AgentStatus() {

  return (

    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="text-xl font-semibold">
        AI Agent Network
      </h2>


      <p className="mt-2 text-sm text-zinc-400">
        TaskPilot AI agents working together
      </p>



      <div className="mt-6 space-y-4">


        {agents.map((agent)=>{

          const Icon = agent.icon;


          return (

            <div
              key={agent.name}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-4"
            >


              <div className="flex items-center gap-3">

                <Icon
                  size={20}
                  className="text-indigo-400"
                />


                <span>
                  {agent.name}
                </span>

              </div>



              <span className="text-sm text-zinc-400">
                {agent.status}
              </span>


            </div>

          );


        })}


      </div>


    </div>

  );

}