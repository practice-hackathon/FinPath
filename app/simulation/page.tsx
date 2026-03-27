"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Nav from "@/components/Nav";
import Coach from "@/components/Coach";

interface Pt  { label: string; amount: number; }
interface Choice {
  icon: string; label: string; desc: string; delta: number;
  verdict: "great" | "good" | "bad"; vLabel: string;
  explanation: string; chart: Pt[]; color: string;
}
interface Scenario {
  title: string; context: string;
  choices: Record<"save"|"spend"|"invest", Choice>;
}

type CK = "save" | "spend" | "invest";

const SCENARIOS: Scenario[] = [
  {
    title: "You received a $2,000 bonus",
    context: "Your paycheck arrived with an unexpected $2,000 bonus. Your emergency fund is half-funded and you carry no high-interest debt. What you do next shapes your financial trajectory.",
    choices: {
      save:    { icon:"🏦", label:"Save it",     desc:"High-yield savings account at ~4.5% APY",   delta:10,  verdict:"good",  vLabel:"Smart Move",         color:"#10b981", explanation:"Saving builds your emergency fund and earns passive interest. At 4.5% APY, $2,000 earns ~$90/year automatically. It also builds the habit: windfalls strengthen your foundation before lifestyle upgrades.", chart:[{label:"Now",amount:2000},{label:"Yr 1",amount:2090},{label:"Yr 2",amount:2184},{label:"Yr 3",amount:2282}] },
      spend:   { icon:"🛍️", label:"Spend it",   desc:"Treat yourself — you've earned it",          delta:-15, verdict:"bad",   vLabel:"High Risk",          color:"#ef4444", explanation:"Spending the full bonus leaves you financially where you started. Without savings, the next unexpected expense goes on a credit card at 20%+ APR — costing far more than the bonus was worth.", chart:[{label:"Now",amount:2000},{label:"Yr 1",amount:600},{label:"Yr 2",amount:0},{label:"Yr 3",amount:-400}] },
      invest:  { icon:"📈", label:"Invest it",   desc:"Broad index fund (VTI/VOO) at ~8-10%/yr",   delta:20,  verdict:"great", vLabel:"Excellent Decision", color:"#3b82f6", explanation:"At a historical ~8-10% annual return, $2,000 becomes ~$4,322 in 10 years without adding another dollar. At 20 years: ~$9,321. This is the foundational math of long-term wealth building.", chart:[{label:"Now",amount:2000},{label:"Yr 1",amount:2160},{label:"Yr 2",amount:2333},{label:"Yr 3",amount:2519}] },
    },
  },
  {
    title: "Your rent goes up $400/month",
    context: "Your landlord announced a $400/month increase effective in 30 days. That's $4,800/year less to work with. You have three realistic options and a limited window to decide.",
    choices: {
      save:    { icon:"🤝", label:"Negotiate",           desc:"Counter-offer with a 2-year lease",          delta:12,  verdict:"good",  vLabel:"Smart Leverage",     color:"#10b981", explanation:"Landlords prefer reliable tenants over vacancy. A counter-offer of $150–200 increase with a 2-year commitment succeeds ~60% of the time. A $200/month win saves $2,400/year automatically.", chart:[{label:"Now",amount:0},{label:"Yr 1",amount:2400},{label:"Yr 2",amount:4800},{label:"Yr 3",amount:7200}] },
      spend:   { icon:"😞", label:"Absorb it fully",    desc:"Pay the full increase, cut elsewhere",        delta:-10, verdict:"bad",   vLabel:"Budget Hit",         color:"#ef4444", explanation:"Absorbing $400/month without renegotiating is $4,800/year less for savings and investing. Over 5 years at 8% opportunity cost that's ~$28,000 in lost potential wealth — for never making one phone call.", chart:[{label:"Now",amount:0},{label:"Yr 1",amount:-4800},{label:"Yr 2",amount:-9600},{label:"Yr 3",amount:-14400}] },
      invest:  { icon:"📦", label:"Move somewhere cheaper", desc:"Relocate and invest the savings",         delta:18,  verdict:"great", vLabel:"Maximum Leverage",   color:"#3b82f6", explanation:"Housing is your biggest monthly lever. If moving saves $600/month vs the new rent, investing that monthly for 10 years at 8% = ~$110,000. One uncomfortable decision compounds into a massive wealth difference.", chart:[{label:"Now",amount:0},{label:"Yr 1",amount:7500},{label:"Yr 2",amount:15600},{label:"Yr 3",amount:24400}] },
    },
  },
  {
    title: "You have $500 left over this month",
    context: "After all expenses are paid, $500 is sitting in your checking account. You're debt-free, have a $1,000 emergency fund, and no clear plan for this money. What's the optimal move?",
    choices: {
      save:    { icon:"🛡️", label:"Grow emergency fund", desc:"Build toward the 3–6 month target",          delta:8,   verdict:"good",  vLabel:"Solid Choice",       color:"#10b981", explanation:"A 3–6 month emergency fund is a stability cornerstone. Moving this to a HYSA at 4.5% APY grows it passively while protecting you from going into credit card debt on the next unexpected expense.", chart:[{label:"Now",amount:1000},{label:"Mo 3",amount:2500},{label:"Mo 6",amount:4000},{label:"Mo 12",amount:7000}] },
      spend:   { icon:"🎲", label:"Spend freely",        desc:"It's extra money — enjoy it",                delta:-8,  verdict:"bad",   vLabel:"Opportunity Cost",   color:"#ef4444", explanation:"Spending extra money without a plan is how people stay on a financial treadmill. With only $1,000 in savings you're one car repair away from credit card debt. This $500 could be real financial security.", chart:[{label:"Now",amount:500},{label:"Mo 3",amount:150},{label:"Mo 6",amount:0},{label:"Mo 12",amount:-200}] },
      invest:  { icon:"🚀", label:"Open a Roth IRA",    desc:"Invest in a index fund, tax-free growth",    delta:20,  verdict:"great", vLabel:"Optimal Move",       color:"#3b82f6", explanation:"You're debt-free with a starter emergency fund — this is exactly when investing begins. $500 in a Roth IRA at age 22, growing at 8%, is worth ~$7,956 at age 62. Every month you wait costs you compound growth.", chart:[{label:"Now",amount:500},{label:"Yr 5",amount:735},{label:"Yr 10",amount:1080},{label:"Yr 20",amount:2330}] },
    },
  },
];

function Chart({ data, color }: { data: Pt[]; color: string }) {
  const W = 260, H = 110, px = 10, py = 14;
  const vals = data.map((d) => d.amount);
  const min  = Math.min(...vals), max = Math.max(...vals);
  const rng  = max - min || 1;
  type Mapped = { x: number; y: number; label: string; amount: number };
  const pts: Mapped[] = data.map((d, i) => ({
    x: px + (i / (data.length - 1)) * (W - px * 2),
    y: H - py - ((d.amount - min) / rng) * (H - py * 2),
    label: d.label, amount: d.amount,
  }));
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const area = `${line} L${pts[pts.length - 1].x},${H} L${pts[0].x},${H} Z`;
  const gid  = `cg${color.replace("#", "")}`;
  const fmt  = (n: number) => n >= 1000 ? `$${(n/1000).toFixed(1)}k` : n >= 0 ? `$${n}` : `-$${Math.abs(n)}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gid})`} />
      <path d={line}  fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="4" fill={color} stroke="#0a1628" strokeWidth="2" />
          <text x={p.x} y={H - 1}    textAnchor="middle" fontSize="9"   fill="rgba(255,255,255,0.45)" fontFamily="DM Sans,sans-serif">{p.label}</text>
          <text x={p.x} y={p.y - 8}  textAnchor="middle" fontSize="8.5" fill={color}                  fontFamily="DM Sans,sans-serif" fontWeight="600">{fmt(p.amount)}</text>
        </g>
      ))}
    </svg>
  );
}

export default function Simulation() {
  const router = useRouter();
  const [si,       setSi]       = useState(0);
  const [selected, setSelected] = useState<CK | null>(null);
  const [score,    setScore]    = useState(50);
  const [mounted,  setMounted]  = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("fp_token")) { router.push("/login"); return; }
    setScore(Number(localStorage.getItem("fp_score") || "50"));
    setMounted(true);
  }, [router]);

  const scenario = SCENARIOS[si];

  const choose = (key: CK) => {
    if (selected) return;
    const ns = Math.max(0, Math.min(100, score + scenario.choices[key].delta));
    setScore(ns);
    localStorage.setItem("fp_score", String(ns));
    setSelected(key);
  };

  const next = () => { setSelected(null); setSi((i) => (i + 1) % SCENARIOS.length); };

  if (!mounted) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-4 animate-spin-slow"
        style={{ borderColor: "rgba(16,185,129,0.2)", borderTopColor: "#10b981" }} />
    </div>
  );

  const vc: Record<string, string> = { great: "#3b82f6", good: "#10b981", bad: "#ef4444" };
  const sc = selected ? scenario.choices[selected] : null;

  return (
    <div className="min-h-screen" style={{ background: "#0a1628" }}>
      <Nav score={score} />
      <main className="max-w-4xl mx-auto px-5 sm:px-8 py-10">
        <button onClick={() => router.push("/dashboard")}
          className="flex items-center gap-2 text-sm mb-8 hover:text-white transition-colors"
          style={{ color: "#94a3b8" }}>← Back to Dashboard</button>

        <motion.div key={si} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-5"
            style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", color: "#f59e0b" }}>
            💡 Scenario {si + 1} of {SCENARIOS.length}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl mb-3">{scenario.title}</h1>
          <p className="text-sm leading-relaxed mb-8 max-w-2xl" style={{ color: "#94a3b8" }}>{scenario.context}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Choices */}
          <div className="flex flex-col gap-3">
            {(["save","spend","invest"] as CK[]).map((key) => {
              const c   = scenario.choices[key];
              const sel = selected === key;
              const oth = selected !== null && !sel;
              return (
                <motion.button key={key} onClick={() => choose(key)} disabled={selected !== null}
                  className="text-left p-5 rounded-xl flex items-start gap-4 transition-all duration-200"
                  style={{
                    background: sel ? `${c.color}12` : "rgba(17,34,64,0.85)",
                    border: `1.5px solid ${sel ? c.color : oth ? "rgba(255,255,255,0.05)" : "rgba(16,185,129,0.18)"}`,
                    opacity: oth ? 0.4 : 1, cursor: selected ? "default" : "pointer",
                  }}
                  whileHover={selected ? {} : { x: 4 }}>
                  <span className="text-3xl mt-0.5 flex-shrink-0">{c.icon}</span>
                  <div>
                    <div className="font-semibold text-sm mb-1">{c.label}</div>
                    <div className="text-xs" style={{ color: "#94a3b8" }}>{c.desc}</div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Result */}
          <div className="flex flex-col gap-4">
            <AnimatePresence mode="wait">
              {!sc ? (
                <motion.div key="ph" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="rounded-xl flex flex-col items-center justify-center text-center p-10"
                  style={{ background: "rgba(17,34,64,0.6)", border: "1px dashed rgba(255,255,255,0.1)", minHeight: 280 }}>
                  <span className="text-4xl mb-4 opacity-30">👆</span>
                  <p className="text-sm" style={{ color: "#94a3b8" }}>Choose an option to see the outcome</p>
                </motion.div>
              ) : (
                <motion.div key="res" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-4">
                  <div className="rounded-xl p-5" style={{ background: "rgba(17,34,64,0.85)", border: `1px solid ${vc[sc.verdict]}30` }}>
                    <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: vc[sc.verdict] }}>{sc.vLabel}</div>
                    <p className="text-sm leading-relaxed" style={{ color: "#d1d5db" }}>{sc.explanation}</p>
                  </div>
                  <div className="rounded-xl p-5" style={{ background: "rgba(17,34,64,0.85)", border: "1px solid rgba(16,185,129,0.15)" }}>
                    <div className="text-xs uppercase tracking-wider mb-3" style={{ color: "#94a3b8" }}>Projected Outcome</div>
                    <div style={{ height: 110 }}><Chart data={sc.chart} color={sc.color} /></div>
                  </div>
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl"
                    style={{ background: "rgba(17,34,64,0.85)", border: "1px solid rgba(16,185,129,0.15)" }}>
                    <span className="text-2xl font-bold font-display" style={{ color: sc.delta >= 0 ? "#10b981" : "#ef4444" }}>
                      {sc.delta >= 0 ? "+" : ""}{sc.delta}
                    </span>
                    <div>
                      <div className="text-sm font-medium">Confidence score updated</div>
                      <div className="text-xs" style={{ color: "#94a3b8" }}>New score: {score}/100</div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {selected && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3 mt-8 flex-wrap">
            <button onClick={next}
              className="px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5"
              style={{ background: "#10b981", color: "#0a1628", boxShadow: "0 0 20px rgba(16,185,129,0.3)" }}>
              Next Scenario →
            </button>
            <button onClick={() => router.push("/dashboard")}
              className="px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5"
              style={{ background: "rgba(255,255,255,0.07)", color: "#f8fafc", border: "1px solid rgba(255,255,255,0.1)" }}>
              Back to Dashboard
            </button>
          </motion.div>
        )}
      </main>
      <Coach />
    </div>
  );
}
