"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import Coach from "@/components/Coach";

interface Module { title: string; summary: string; lesson: string; }

export default function Lesson() {
  const router = useRouter();
  const [mod,       setMod]       = useState<Module | null>(null);
  const [index,     setIndex]     = useState(0);
  const [total,     setTotal]     = useState(5);
  const [score,     setScore]     = useState(50);
  const [completed, setCompleted] = useState<number[]>([]);
  const [done,      setDone]      = useState(false);
  const [mounted,   setMounted]   = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("fp_token")) { router.push("/login"); return; }
    const roadmap: Module[] = JSON.parse(localStorage.getItem("fp_roadmap") || "[]");
    const idx  = Number(localStorage.getItem("fp_current_lesson") || "0");
    const comp: number[] = JSON.parse(localStorage.getItem("fp_completed") || "[]");
    const sc   = Number(localStorage.getItem("fp_score") || "50");
    if (!roadmap[idx]) { router.push("/dashboard"); return; }
    setMod(roadmap[idx]);
    setIndex(idx);
    setTotal(roadmap.length);
    setCompleted(comp);
    setScore(sc);
    setDone(comp.includes(idx));
    setMounted(true);
  }, [router]);

  const complete = () => {
    let newComp  = completed;
    let newScore = score;
    if (!done) {
      newComp  = [...completed, index];
      newScore = Math.min(100, score + 10);
      localStorage.setItem("fp_completed", JSON.stringify(newComp));
      localStorage.setItem("fp_score", String(newScore));
      setCompleted(newComp);
      setScore(newScore);
      setDone(true);
    }
    if (index + 1 < total) {
      localStorage.setItem("fp_current_lesson", String(index + 1));
      router.push("/lesson");
    } else {
      router.push("/dashboard");
    }
  };

  if (!mounted || !mod) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-4 animate-spin-slow"
        style={{ borderColor: "rgba(16,185,129,0.2)", borderTopColor: "#10b981" }} />
    </div>
  );

  const pct = (index / total) * 100;

  return (
    <div className="min-h-screen" style={{ background: "#0a1628" }}>
      <Nav score={score} />

      {/* Top progress bar */}
      <div className="h-1 w-full" style={{ background: "rgba(255,255,255,0.06)" }}>
        <motion.div className="h-full" style={{ background: "#10b981" }}
          initial={{ width: 0 }} animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }} />
      </div>

      <main className="max-w-2xl mx-auto px-5 sm:px-8 py-10">
        <button onClick={() => router.push("/dashboard")}
          className="flex items-center gap-2 text-sm mb-8 transition-colors hover:text-white"
          style={{ color: "#94a3b8" }}>
          ← Back to Dashboard
        </button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-5"
            style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)", color: "#10b981" }}>
            Module {index + 1} of {total}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl mb-3 leading-tight">{mod.title}</h1>
          <p className="text-sm mb-8" style={{ color: "#94a3b8" }}>{mod.summary}</p>

          {/* Lesson content */}
          <div className="lesson-body rounded-2xl p-6 sm:p-8 mb-8"
            style={{ background: "rgba(17,34,64,0.85)", border: "1px solid rgba(16,185,129,0.15)" }}
            dangerouslySetInnerHTML={{ __html: mod.lesson }} />

          {done && (
            <div className="flex items-center gap-2 text-sm mb-6 px-4 py-3 rounded-xl"
              style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)", color: "#f59e0b" }}>
              ✓ Lesson completed — +10 pts earned
            </div>
          )}

          <div className="flex gap-3 flex-wrap">
            <button onClick={complete}
              className="px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5"
              style={{ background: "#10b981", color: "#0a1628", boxShadow: "0 0 24px rgba(16,185,129,0.3)" }}>
              {done
                ? index + 1 < total ? "Next Lesson →" : "Back to Dashboard"
                : index + 1 < total ? "Complete & Continue →" : "Complete Roadmap 🏆"}
            </button>
            <button onClick={() => router.push("/simulation")}
              className="px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5"
              style={{ background: "transparent", color: "#10b981", border: "1.5px solid #10b981" }}>
              Try Simulation 🎮
            </button>
          </div>
        </motion.div>
      </main>
      <Coach />
    </div>
  );
}
