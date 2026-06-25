export default function BehaviorScore() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="text-xl font-semibold">
        Behavior Intelligence
      </h2>

      <div className="mt-6">

        <div className="flex items-center justify-between">
          <span>Consistency Score</span>
          <span className="text-green-400">84%</span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span>Focus Score</span>
          <span className="text-indigo-400">79%</span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span>Burnout Risk</span>
          <span className="text-yellow-400">Low</span>
        </div>

      </div>

      <p className="mt-6 text-sm text-zinc-400">
        AI detected strong consistency patterns this week.
      </p>

    </div>
  );
}