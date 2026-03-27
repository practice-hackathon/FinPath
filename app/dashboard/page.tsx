"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import Coach from "@/components/Coach";

interface Module { title: string; summary: string; lesson: string; }

const TIERS = [
  { min: 0,   label: "Just Getting Started",  desc: "Complete your first lesson to build momentum." },
  { min: 30,  label: "Building Foundations",   desc: "You're laying the groundwork for financial confidence." },
  { min: 55,  label: "Growing Competent",      desc: "Real knowledge is forming. Keep going." },
  { min: 75,  label: "Financially Aware",      desc: "You understand concepts most adults never learn." },
  { min: 90,  label: "FinPath Graduate 🏆",    desc: "Outstanding. You have the knowledge to transform your finances." },
];

function getTier(score: number) {
  return [...TIERS].reverse().find((t) => score >= t.min) ?? TIERS[0];
}

export default function Dashboard() {
  const router  = useRouter();
  const [roadmap,   setRoadmap]   = useState<Module[]>([]);
  const [score,     setScore]     = useState(50);
  const [completed, setCompleted] = useState<number[]>([]);
  const [name,      setName]      = useState("Learner");
  const [mounted,   setMounted]   = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("fp_token")) { router.push("/login"); return; }
    const email = localStorage.getItem("fp_email") || "";
    setName(email.split("@")[0] || "Learner");

    const raw = localStorage.getItem("fp_roadmap");
    if (!raw || raw === "null") { router.push("/onboarding"); return; }
    try { setRoadmap(JSON.parse(raw)); } catch { router.push("/onboarding"); return; }

    setScore(Number(localStorage.getItem("fp_score") || "50"));
    setCompleted(JSON.parse(localStorage.getItem("fp_completed") || "[]"));
    setMounted(true);
  }, [router]);

  const openLesson = (i: number) => {
    localStorage.setItem("fp_current_lesson", String(i));
    router.push("/lesson");
  };

  if (!mounted) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-4 animate-spin-slow"
        style={{ borderColor: "rgba(16,185,129,0.2)", borderTopColor: "#10b981" }} />
    </div>
  );

  const tier   = getTier(score);
  const pct    = Math.min(score, 100);
  const circ   = 2 * Math.PI * 54;
  const offset = circ * (1 - pct / 100);
  const cap    = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  return (
    <div className="min-h-screen" style={{ background: "#0a1628" }}>
      <Nav score={score} />
      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-10">

        {/* Greeting */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "#94a3b8" }}>Your Journey</p>
          <h1 className="font-display text-4xl sm:text-5xl">
            Good day, <span style={{ color: "#10b981" }}>{cap(name)}</span> 👋
          </h1>
        </motion.div>

        {/* Score card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="rounded-2xl p-6 sm:p-8 mb-8 flex flex-col sm:flex-row gap-6 items-center"
          style={{ background: "rgba(17,34,64,0.85)", border: "1px solid rgba(16,185,129,0.2)" }}>

          {/* Ring */}
          <div className="relative flex-shrink-0" style={{ width: 130, height: 130 }}>
            <svg width="130" height="130" viewBox="0 0 130 130" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="65" cy="65" r="54" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="11" />
              <circle cx="65" cy="65" r="54" fill="none" stroke="#10b981" strokeWidth="11"
                strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
                style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)" }} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-4xl leading-none">{score}</span>
              <span className="text-xs uppercase tracking-wider mt-1" style={{ color: "#94a3b8" }}>Score</span>
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 text-center sm:text-left">
            <h2 className="font-display text-2xl mb-2">{tier.label}</h2>
            <p className="text-sm mb-4" style={{ color: "#94a3b8" }}>{tier.desc}</p>
            <div className="flex justify-between text-xs mb-1.5" style={{ color: "#94a3b8" }}>
              <span>Progress</span><span>{pct}%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
              <div className="h-full rounded-full transition-all duration-1000"
                style={{ width: `${pct}%`, background: "#10b981" }} />
            </div>
            <div className="flex gap-3 mt-5 flex-wrap justify-center sm:justify-start">
              <span className="text-xs px-3 py-1.5 rounded-full font-medium"
                style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", border: "1px solid rgba(16,185,129,0.2)" }}>
                {completed.length}/{roadmap.length} modules done
              </span>
              {completed.length === roadmap.length && roadmap.length > 0 && (
                <span className="text-xs px-3 py-1.5 rounded-full font-medium"
                  style={{ background: "rgba(245,158,11,0.1)", color: "#f59e0b", border: "1px solid rgba(245,158,11,0.2)" }}>
                  🏆 Roadmap Complete!
                </span>
              )}
            </div>
          </div>
        </motion.div>

        {/* Quick actions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-10">
          <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "#94a3b8" }}>Quick Actions</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { icon: "🎮", label: "Run Simulation",  desc: "Practice real decisions",  fn: () => router.push("/simulation") },
              { icon: "🤖", label: "Ask AI Coach",    desc: "Instant financial clarity", fn: () => (document.querySelector(".coach-fab-btn") as HTMLButtonElement)?.click() },
              { icon: "🔄", label: "Redo Onboarding", desc: "Update your goals",        fn: () => router.push("/onboarding") },
            ].map((a) => (
              <button key={a.label} onClick={a.fn}
                className="text-left p-5 rounded-xl transition-all duration-200 hover:-translate-y-1"
                style={{ background: "rgba(17,34,64,0.85)", border: "1px solid rgba(16,185,129,0.15)" }}>
                <div className="text-2xl mb-3">{a.icon}</div>
                <div className="text-sm font-semibold mb-1">{a.label}</div>
                <div className="text-xs" style={{ color: "#94a3b8" }}>{a.desc}</div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Roadmap */}
        <div>
          <p className="text-xs uppercase tracking-widest mb-5" style={{ color: "#94a3b8" }}>Your Learning Roadmap</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {roadmap.map((mod: Module, i: number) => {
              const done  = completed.includes(i);
              const avail = i === 0 || completed.includes(i - 1);
              const locked = !avail && !done;
              return (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.08 }}
                  onClick={() => !locked && openLesson(i)}
                  className="rounded-xl p-5 transition-all duration-200"
                  style={{
                    background: "rgba(17,34,64,0.85)",
                    border: `1.5px solid ${done ? "rgba(245,158,11,0.4)" : avail ? "rgba(16,185,129,0.3)" : "rgba(255,255,255,0.06)"}`,
                    cursor: locked ? "not-allowed" : "pointer",
                    opacity: locked ? 0.45 : 1,
                  }}
                  whileHover={locked ? {} : { y: -4, boxShadow: "0 12px 32px rgba(0,0,0,0.35)" }}>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{
                        background: done ? "rgba(245,158,11,0.15)" : "rgba(16,185,129,0.12)",
                        border: `1px solid ${done ? "rgba(245,158,11,0.3)" : "rgba(16,185,129,0.25)"}`,
                        color: done ? "#f59e0b" : "#10b981",
                      }}>
                      {done ? "✓" : i + 1}
                    </div>
                    <span className="text-xs uppercase tracking-wider" style={{ color: "#94a3b8" }}>Module {i + 1}</span>
                  </div>
                  <h3 className="font-semibold text-sm mb-2 leading-snug">{mod.title}</h3>
                  <p className="text-xs leading-relaxed mb-4" style={{ color: "#94a3b8" }}>{mod.summary}</p>
                  <div className="flex items-center gap-2 text-xs font-medium">
                    <span className="w-1.5 h-1.5 rounded-full"
                      style={{
                        background: done ? "#f59e0b" : avail ? "#10b981" : "#94a3b8",
                        animation: avail && !done ? "pulse 2s infinite" : "none",
                      }} />
                    <span style={{ color: done ? "#f59e0b" : avail ? "#10b981" : "#94a3b8" }}>
                      {done ? "Completed" : avail ? "Start lesson →" : "Locked"}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </main>
      <Coach />
    </div>
  );
}
