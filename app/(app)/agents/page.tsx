const agents = [
  "Goal Understanding Agent",
  "Task Decomposition Agent",
  "Priority Intelligence Agent",
  "Smart Scheduling Agent",
  "Accountability Agent",
  "Reflection Agent",
  "Behavior Intelligence Agent",
  "Adaptive Replanning Agent",
];

export default function AgentsPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-10">

      <div className="mx-auto max-w-4xl">

        <h1 className="text-4xl font-bold">
          AI Agent Workflow
        </h1>

        <p className="mt-3 text-zinc-400">
          How TaskPilot AI converts goals into completed outcomes.
        </p>

        <div className="mt-12 space-y-4">

          {agents.map((agent, index) => (
            <div key={agent}>

              <div className="rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 p-5 backdrop-blur-xl">

                <h2 className="font-semibold text-lg">
                  {agent}
                </h2>

              </div>

              {index !== agents.length - 1 && (
                <div className="flex justify-center py-2 text-2xl text-indigo-400">
                  ↓
                </div>
              )}

            </div>
          ))}

        </div>

      </div>

    </main>
  );
}