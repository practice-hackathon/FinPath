"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const GOALS = [
  { value: "Get out of debt",  icon: "💳", desc: "Understand and pay down what you owe" },
  { value: "Build savings",   icon: "🏦", desc: "Create an emergency fund and save consistently" },
  { value: "Start investing", icon: "📈", desc: "Learn stocks, ETFs, and compound growth" },
  { value: "Budget better",   icon: "📊", desc: "Take control of where your money goes" },
];

const LEVELS = [
  { value: "Complete beginner", icon: "🌱", desc: "I barely know what a budget is" },
  { value: "Some basics",       icon: "📚", desc: "I know what savings and interest are" },
  { value: "Intermediate",      icon: "🔥", desc: "I track spending and know basic investing terms" },
];

const GEN_STEPS = [
  "Analysing your goals & profile",
  "Selecting relevant modules",
  "Writing personalised lessons",
  "Preparing your simulations",
];

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ age: "", income: "", goal: "", level: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [genStep, setGenStep] = useState(-1);

  const next = () => {
    setError("");
    if (step === 0 && (!form.age || !form.income)) { setError("Please select both fields."); return; }
    if (step === 1 && !form.goal)  { setError("Please choose a goal."); return; }
    setStep((s) => s + 1);
  };

  const submit = async () => {
    setError("");
    if (!form.level) { setError("Please select your knowledge level."); return; }
    setLoading(true);
    setStep(3);

    // Animate generation steps
    GEN_STEPS.forEach((_, i) => setTimeout(() => setGenStep(i), 500 + i * 900));

    try {
      const res = await fetch("/api/roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");

      // BUG FIX #2 — validate array shape before storing
      if (!Array.isArray(data.roadmap) || !data.roadmap[0]?.title) {
        throw new Error("Malformed roadmap response");
      }

      localStorage.setItem("fp_roadmap",    JSON.stringify(data.roadmap));
      localStorage.setItem("fp_onboarding", JSON.stringify(form));
      localStorage.setItem("fp_score",      "50");
      localStorage.setItem("fp_completed",  "[]");

      setTimeout(() => router.push("/dashboard"), 4600);
    } catch {
      setLoading(false);
      setStep(2);
      setError("Failed to generate roadmap. Please try again.");
    }
  };

  // Generating screen
  if (step === 3) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <div
          className="w-16 h-16 rounded-full border-4 animate-spin-slow mb-8"
          style={{ borderColor: "rgba(16,185,129,0.2)", borderTopColor: "#10b981" }}
        />
        <h2 className="font-display text-4xl mb-3">Building your roadmap…</h2>
        <p className="text-sm mb-10" style={{ color: "#94a3b8" }}>
          Personalising based on your profile
        </p>
        <div className="flex flex-col gap-3 w-full max-w-xs">
          {GEN_STEPS.map((label, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-500"
              style={{
                background: genStep >= i ? "rgba(16,185,129,0.08)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${genStep >= i ? "rgba(16,185,129,0.25)" : "rgba(255,255,255,0.06)"}`,
                color: genStep >= i ? "#10b981" : "#94a3b8",
              }}
            >
              <span>{genStep >= i ? "✅" : "⏳"}</span> {label}
            </div>
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-lg animate-fadeup">
        {/* Progress bar */}
        <div className="flex gap-2 mb-8">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex-1 h-1 rounded-full transition-all duration-500"
              style={{ background: i <= step ? "#10b981" : "rgba(255,255,255,0.1)" }}
            />
          ))}
        </div>

        <div
          className="rounded-2xl p-8"
          style={{
            background: "rgba(17,34,64,0.9)",
            border: "1px solid rgba(16,185,129,0.2)",
            backdropFilter: "blur(12px)",
          }}
        >
          <AnimatePresence mode="wait">
            {/* Step 0 — Age & Income */}
            {step === 0 && (
              <motion.div
                key="s0"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
              >
                <h2 className="font-display text-3xl mb-2">Tell us about yourself</h2>
                <p className="text-sm mb-6" style={{ color: "#94a3b8" }}>
                  We use this to personalise every module, lesson, and example.
                </p>
                {error && <p className="text-xs mb-4" style={{ color: "#fca5a5" }}>{error}</p>}

                {[
                  {
                    label: "Your Age",
                    id: "age",
                    options: ["16–18", "19–22", "23–26", "27–30", "30+"],
                  },
                  {
                    label: "Monthly Income",
                    id: "income",
                    options: ["No income / Student", "$1–$1,500", "$1,500–$3,000", "$3,000–$5,000", "$5,000+"],
                  },
                ].map((sel) => (
                  <div key={sel.id} className="mb-4">
                    <label
                      className="block text-xs font-medium mb-2 uppercase tracking-widest"
                      style={{ color: "#cbd5e1" }}
                    >
                      {sel.label}
                    </label>
                    <select
                      className="w-full rounded-xl p-3 text-sm text-white focus:outline-none"
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        border: "1.5px solid rgba(255,255,255,0.12)",
                      }}
                      value={form[sel.id as "age" | "income"]}
                      onChange={(e) => setForm({ ...form, [sel.id]: e.target.value })}
                    >
                      <option value="">Select…</option>
                      {sel.options.map((o) => (
                        <option key={o} value={o} style={{ background: "#112240" }}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Step 1 — Goal */}
            {step === 1 && (
              <motion.div
                key="s1"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
              >
                <h2 className="font-display text-3xl mb-2">What&apos;s your main goal?</h2>
                <p className="text-sm mb-6" style={{ color: "#94a3b8" }}>
                  Pick the one that matters most right now.
                </p>
                {error && <p className="text-xs mb-4" style={{ color: "#fca5a5" }}>{error}</p>}
                <div className="grid grid-cols-2 gap-3">
                  {GOALS.map((g) => (
                    <button
                      key={g.value}
                      onClick={() => setForm({ ...form, goal: g.value })}
                      className="text-left p-4 rounded-xl transition-all duration-200"
                      style={{
                        background: form.goal === g.value ? "rgba(16,185,129,0.12)" : "rgba(255,255,255,0.04)",
                        border: `1.5px solid ${form.goal === g.value ? "#10b981" : "rgba(255,255,255,0.1)"}`,
                        color: form.goal === g.value ? "#10b981" : "#f8fafc",
                      }}
                    >
                      <span className="text-2xl block mb-2">{g.icon}</span>
                      <span className="block text-sm font-semibold mb-1">{g.value}</span>
                      <span className="block text-xs" style={{ color: "#94a3b8" }}>{g.desc}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2 — Level */}
            {step === 2 && (
              <motion.div
                key="s2"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
              >
                <h2 className="font-display text-3xl mb-2">How much do you know?</h2>
                <p className="text-sm mb-6" style={{ color: "#94a3b8" }}>
                  Honest answer = better roadmap. No wrong answer.
                </p>
                {error && <p className="text-xs mb-4" style={{ color: "#fca5a5" }}>{error}</p>}
                <div className="flex flex-col gap-3">
                  {LEVELS.map((l) => (
                    <button
                      key={l.value}
                      onClick={() => setForm({ ...form, level: l.value })}
                      className="text-left p-4 rounded-xl transition-all duration-200 flex items-start gap-4"
                      style={{
                        background: form.level === l.value ? "rgba(16,185,129,0.12)" : "rgba(255,255,255,0.04)",
                        border: `1.5px solid ${form.level === l.value ? "#10b981" : "rgba(255,255,255,0.1)"}`,
                        color: form.level === l.value ? "#10b981" : "#f8fafc",
                      }}
                    >
                      <span className="text-2xl">{l.icon}</span>
                      <div>
                        <span className="block text-sm font-semibold mb-0.5">{l.value}</span>
                        <span className="block text-xs" style={{ color: "#94a3b8" }}>{l.desc}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Nav buttons */}
          <div className="flex justify-between items-center mt-8">
            {step > 0 ? (
              <button
                onClick={() => setStep((s) => s - 1)}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#f8fafc",
                }}
              >
                ← Back
              </button>
            ) : <span />}

            {step < 2 ? (
              <button
                onClick={next}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold transition-all hover:-translate-y-0.5"
                style={{ background: "#10b981", color: "#0a1628" }}
              >
                Continue →
              </button>
            ) : (
              <button
                onClick={submit}
                disabled={loading}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold transition-all hover:-translate-y-0.5 disabled:opacity-50"
                style={{ background: "#10b981", color: "#0a1628" }}
              >
                Generate My Roadmap ✨
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
