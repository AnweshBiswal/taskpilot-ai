import { ArrowRight, Brain, CalendarDays, Sparkles, Target } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/30 blur-3xl" />
      </div>


      {/* Hero */}
      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-32 text-center">

        <div className="mb-6 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-indigo-300">
          <Sparkles size={16}/>
          Powered by Gemini AI
        </div>


        <h1 className="max-w-4xl text-5xl font-bold tracking-tight sm:text-7xl">
          Stop Planning.
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
            Start Finishing.
          </span>
        </h1>


        <p className="mt-8 max-w-2xl text-lg text-zinc-400">
          TaskPilot AI is your AI execution coach that transforms goals into
          completed outcomes through intelligent planning, scheduling,
          accountability, and adaptive replanning.
        </p>


        <div className="mt-10 flex gap-4">

          <a
            href="/goals"
            className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-medium text-black transition hover:scale-105"
          >
            Create Your Plan
            <ArrowRight size={18}/>
          </a>


          <a
            href="/dashboard"
            className="rounded-xl border border-white/20 px-6 py-3 text-zinc-200 transition hover:bg-white/10"
          >
            Open Dashboard
          </a>

        </div>

      </section>



      {/* Features */}

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-32 md:grid-cols-3">


        <FeatureCard
          icon={<Brain />}
          title="AI Execution Coach"
          text="Understands your goals and converts them into realistic action plans."
        />


        <FeatureCard
          icon={<CalendarDays />}
          title="Smart Scheduling"
          text="Creates time blocks and adapts when tasks are missed."
        />


        <FeatureCard
          icon={<Target />}
          title="Behavior Intelligence"
          text="Finds productivity patterns and improves your execution habits."
        />


      </section>

    </main>
  );
}



function FeatureCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {

  return (

    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:-translate-y-1">

      <div className="mb-4 text-indigo-400">
        {icon}
      </div>


      <h3 className="text-xl font-semibold">
        {title}
      </h3>


      <p className="mt-3 text-zinc-400">
        {text}
      </p>

    </div>

  );
}