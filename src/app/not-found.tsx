"use client";
import Link from "next/link";
import {
  ArrowLeft,
  Home,
  Search,
  Sparkles,
} from "lucide-react";

import "./not-found-animations.css";

const stars = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  delay: `${(i % 5) * 0.4}s`,
}));

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050816] px-5 py-16 text-white">

      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/15 blur-[130px]" />

      <div className="pulse-glow-404 pointer-events-none absolute left-10 top-20 h-48 w-48 rounded-full bg-purple-600/20 blur-[90px]" />

      <div className="pulse-glow-404 pointer-events-none absolute bottom-10 right-10 h-52 w-52 rounded-full bg-cyan-500/15 blur-[100px]" />

      {/* Star Particles */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="twinkle-404 pointer-events-none absolute h-1 w-1 rounded-full bg-cyan-200"
          style={{
            left: star.left,
            top: star.top,
            animationDelay: star.delay,
          }}
        />
      ))}

      {/* Main Content */}
      <section className="relative z-10 mx-auto w-full max-w-3xl text-center">

        {/* Badge */}
        <div className="slide-up-404 mb-8 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-5 py-2 text-sm text-blue-300">
          <Sparkles size={16} />
          Lost in the Digital Universe
        </div>

        {/* Animated 404 */}
        <div className="relative mx-auto flex h-[230px] items-center justify-center sm:h-[300px]">

          {/* First Orbit */}
          <div className="orbit-404 absolute h-[210px] w-[210px] rounded-full border border-dashed border-blue-400/30 sm:h-[280px] sm:w-[280px]">
            <span className="absolute -top-2 left-1/2 h-4 w-4 rounded-full bg-cyan-300 shadow-[0_0_25px_8px_rgba(34,211,238,.6)]" />
          </div>

          {/* Second Orbit */}
          <div
            className="orbit-404 absolute h-[170px] w-[170px] rounded-full border border-purple-400/20 sm:h-[230px] sm:w-[230px]"
            style={{
              animationDirection: "reverse",
              animationDuration: "18s",
            }}
          >
            <span className="absolute bottom-4 right-5 h-3 w-3 rounded-full bg-purple-400 shadow-[0_0_20px_5px_rgba(168,85,247,.6)]" />
          </div>

          {/* 404 Number */}
          <h1 className="float-404 relative z-10 select-none bg-gradient-to-b from-white via-blue-200 to-blue-600 bg-clip-text text-[115px] font-black leading-none tracking-tighter text-transparent drop-shadow-[0_0_35px_rgba(59,130,246,.35)] sm:text-[180px] md:text-[210px]">
            404
          </h1>
        </div>

        {/* Heading */}
        <div className="slide-up-404" style={{ animationDelay: "0.2s" }}>
          <h2 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">
            Oops! Page Not Found
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
            The page you are looking for has disappeared
            into the digital universe. Let's get you back
            on the right track.
          </p>
        </div>

        {/* Error Information */}
        <div
          className="slide-up-404 mx-auto mt-8 max-w-md rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl"
          style={{ animationDelay: "0.4s" }}
        >
          <div className="flex items-center justify-center gap-3 text-sm text-slate-400">
            <Search size={17} className="text-cyan-400" />
            <span>Error Code:</span>
            <span className="font-mono font-bold text-blue-300">
              404_NOT_FOUND
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div
          className="slide-up-404 mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
          style={{ animationDelay: "0.6s" }}
        >
          <Link
            href="/"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 font-semibold shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-blue-500/40 sm:w-auto"
          >
            <Home size={18} />
            Back to Home
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-7 py-3.5 font-semibold text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white sm:w-auto"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        {/* Footer */}
        <p
          className="slide-up-404 mt-16 text-xs tracking-widest text-slate-600"
          style={{ animationDelay: "0.8s" }}
        >
          © 2026 MENTORLAGBE
          <span className="mx-2">·</span>
          FIND YOUR WAY HOME
        </p>

      </section>
    </main>
  );
}
