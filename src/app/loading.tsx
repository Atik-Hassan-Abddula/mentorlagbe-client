import { GraduationCap, Sparkles } from "lucide-react";

export default function Loading() {
  return (
    <main className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center overflow-hidden bg-[#07111f] px-5">
      {/* Background Effects */}
      <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-cyan-500/10 blur-[100px]" />
      <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-teal-500/10 blur-[100px]" />

      <div className="relative flex w-full max-w-sm flex-col items-center text-center">
        {/* Animated Logo */}
        <div className="relative mb-8 flex h-24 w-24 items-center justify-center">
          <div className="absolute inset-0 animate-ping rounded-3xl border border-cyan-400/30" />

          <div className="absolute inset-2 animate-pulse rounded-2xl bg-cyan-400/10" />

          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-teal-500 shadow-xl shadow-cyan-500/30">
            <GraduationCap size={36} className="text-white" />
          </div>

          <Sparkles
            size={20}
            className="absolute -right-3 -top-2 animate-pulse text-cyan-300"
          />
        </div>

        {/* Brand */}
        <h1 className="text-3xl font-extrabold tracking-tight text-white">
          Mentor<span className="text-cyan-400">Lagbe</span>
        </h1>

        <p className="mt-3 text-sm font-medium tracking-wide text-slate-400">
          Connecting Dreams with Mentors
        </p>

        {/* Loading Dots */}
        <div className="mt-10 flex items-center gap-2">
          <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-400 [animation-delay:-0.3s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-400 [animation-delay:-0.15s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-400" />
        </div>

        <p className="mt-4 animate-pulse text-xs font-medium tracking-widest text-cyan-300">
          PREPARING YOUR EXPERIENCE
        </p>

        {/* Animated Progress Bar */}
        <div className="mt-7 h-1 w-64 max-w-full overflow-hidden rounded-full bg-slate-800">
          <div className="h-full w-1/3 animate-[pulse_1.5s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-cyan-400 to-teal-400" />
        </div>

        <p className="mt-8 text-xs text-slate-600">
          Learn <span className="text-cyan-500">•</span> Grow{" "}
          <span className="text-cyan-500">•</span> Achieve
        </p>
      </div>
    </main>
  );
}
