"use client";

import { useState, useRef, useEffect } from "react";

interface Msg { role: "user" | "ai"; text: string; }

const FALLBACKS: Record<string, string> = {
  budget:    "Start with the 50/30/20 rule: 50% needs, 30% wants, 20% savings/debt. Track one month of real spending first — most people underestimate their spending by 30–50%.",
  invest:    "For beginners, a low-cost index fund like VTI covers the entire US market with a 0.03% fee. Invest inside a Roth IRA first for tax-free growth.",
  debt:      "List all debts with their interest rates. Attack the highest-rate debt first (Avalanche method) — it's mathematically optimal and saves the most money overall.",
  save:      "Open a high-yield savings account (HYSA) at an online bank — they pay 4–5% APY vs 0.01% at traditional banks. Automate a transfer on payday so it happens before you can spend it.",
  emergency: "Target 3–6 months of essential expenses. Start with a $1,000 milestone. Keep it in a separate, named HYSA so it's psychologically harder to spend casually.",
  credit:    "Your credit score is most influenced by payment history (35%) and utilisation (30%). Pay on time, every time, and keep card balances below 30% of each card's limit.",
  default:   "Great question! The single most impactful financial habit is automating your savings on payday — before you see the money. What specific area would you like to dig into?",
};

function fallback(msg: string): string {
  const m = msg.toLowerCase();
  for (const [key, val] of Object.entries(FALLBACKS)) {
    if (key !== "default" && m.includes(key)) return val;
  }
  return FALLBACKS.default;
}

export default function Coach() {
  const [open,    setOpen]    = useState(false);
  const [msgs,    setMsgs]    = useState<Msg[]>([{
    role: "ai",
    text: "Hi! I'm your FinPath AI Coach 👋 Ask me anything about budgeting, saving, investing, or debt — I'll give you straight, practical answers.",
  }]);
  const [input,   setInput]   = useState("");
  const [loading, setLoading] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, loading]);

  const send = async () => {
    const msg = input.trim();
    if (!msg || loading) return;
    setInput("");
    setMsgs((p) => [...p, { role: "user", text: msg }]);
    setLoading(true);

    // BUG FIX #7 — pass user profile context so coach personalises responses
    let userContext = null;
    try {
      const ob = localStorage.getItem("fp_onboarding");
      if (ob) userContext = { ...JSON.parse(ob), score: localStorage.getItem("fp_score") || "50" };
    } catch { /* ignore */ }

    try {
      // BUG FIX #10 — Content-Type header was missing in original
      const res  = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, userContext }),
      });
      const data = await res.json();
      setMsgs((p) => [...p, { role: "ai", text: data.reply }]);
    } catch {
      setMsgs((p) => [...p, { role: "ai", text: fallback(msg) }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Panel */}
      {open && (
        <div
          className="absolute bottom-16 right-0 w-80 sm:w-96 rounded-2xl flex flex-col animate-fadeup"
          style={{
            background: "#112240",
            border: "1px solid rgba(16,185,129,0.25)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
            maxHeight: 480,
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4"
            style={{ borderBottom: "1px solid rgba(16,185,129,0.15)" }}>
            <div className="flex items-center gap-2 font-semibold text-sm">
              <span>🤖</span> FinPath AI Coach
              <span className="w-2 h-2 rounded-full" style={{ background: "#10b981", animation: "pulse 2s infinite" }} />
            </div>
            <button onClick={() => setOpen(false)} className="text-xl leading-none hover:opacity-60 transition-opacity"
              style={{ color: "#94a3b8" }}>×</button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3" style={{ minHeight: 0 }}>
            {msgs.map((m, i) => (
              <div key={i}
                className={`text-sm leading-relaxed px-4 py-3 rounded-xl ${m.role === "user" ? "self-end max-w-[80%]" : "self-start"}`}
                style={{
                  background: m.role === "ai" ? "rgba(16,185,129,0.08)" : "rgba(255,255,255,0.07)",
                  border:     m.role === "ai" ? "1px solid rgba(16,185,129,0.2)" : "1px solid rgba(255,255,255,0.1)",
                  color:      m.role === "ai" ? "#f8fafc" : "#94a3b8",
                }}>
                {m.text}
              </div>
            ))}
            {loading && (
              <div className="self-start flex gap-1.5 px-4 py-3 rounded-xl"
                style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)" }}>
                {[0, 0.2, 0.4].map((d, i) => (
                  <span key={i} className="w-2 h-2 rounded-full"
                    style={{ background: "#10b981", animation: `pulse 1s ${d}s infinite` }} />
                ))}
              </div>
            )}
            <div ref={bottom} />
          </div>

          {/* Input */}
          <div className="flex gap-2 p-4" style={{ borderTop: "1px solid rgba(16,185,129,0.15)" }}>
            <input
              className="flex-1 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none transition-all"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
              placeholder="Ask anything about finance…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              onFocus={(e)  => (e.target.style.borderColor = "#10b981")}
              onBlur={(e)   => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
            />
            <button onClick={send} disabled={loading || !input.trim()}
              className="px-4 py-2.5 rounded-xl text-sm font-bold transition-all hover:opacity-90 disabled:opacity-40"
              style={{ background: "#10b981", color: "#0a1628" }}>→</button>
          </div>
        </div>
      )}

      {/* FAB */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="coach-fab-btn w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold transition-all hover:scale-110 animate-glow"
        style={{ background: "#10b981", color: "#0a1628", boxShadow: "0 4px 24px rgba(16,185,129,0.45)" }}
      >
        {open ? "×" : "🤖"}
      </button>
    </div>
  );
}
