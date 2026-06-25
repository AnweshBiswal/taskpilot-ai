import {
  TrendingUp,
  AlertCircle,
} from "lucide-react";

export default function FutureYou() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <div className="flex items-center gap-2">

        <TrendingUp className="text-indigo-400" />

        <h2 className="text-xl font-semibold">
          Future You
        </h2>

      </div>


      <p className="mt-2 text-sm text-zinc-400">
        Predicted outcomes based on current progress
      </p>


      <div className="mt-6 space-y-4">

        <div className="flex justify-between">
          <span>DBMS Assignment</span>
          <span className="text-green-400">
            87%
          </span>
        </div>

        <div className="flex justify-between">
          <span>Internship Application</span>
          <span className="text-green-400">
            92%
          </span>
        </div>

        <div className="flex justify-between">
          <span>Aptitude Test</span>
          <span className="text-yellow-400">
            61%
          </span>
        </div>

      </div>


      <div className="mt-6 rounded-xl bg-black/30 p-4">

        <div className="flex items-center gap-2">
          <AlertCircle size={16} />
          <span className="text-sm">
            Recovery Plan
          </span>
        </div>

        <p className="mt-2 text-sm text-zinc-300">
          Complete one aptitude practice session today
          to increase completion probability above 80%.
        </p>

      </div>

    </div>
  );
}