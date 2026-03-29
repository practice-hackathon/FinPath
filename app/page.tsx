"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const stats = [
  { num: "60%",  label: "of adults lack basic financial literacy" },
  { num: "5-7",  label: "personalized modules per user" },
  { num: "AI",   label: "coach available 24 / 7" },
];

export default function Home() {
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(16,185,129,0.11) 0%, transparent 68%)",
      }}
    >
      {/* Decorative orbs */}
      <div
        className="absolute top-[-80px] left-[-80px] w-[360px] h-[360px] rounded-full animate-float pointer-events-none"
        style={{ background: "rgba(16,185,129,0.06)", filter: "blur(80px)" }}
      />
      <div
        className="absolute bottom-[40px] right-[-60px] w-[280px] h-[280px] rounded-full pointer-events-none"
        style={{
          background: "rgba(59,130,246,0.05)",
          filter: "blur(80px)",
          animationDelay: "2s",
        }}
      />

      <div className="relative z-10 max-w-3xl w-full">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase"
          style={{
            background: "rgba(16,185,129,0.1)",
            border: "1px solid rgba(16,185,129,0.25)",
            color: "#10b981",
          }}
        >
          🌱 Financial Literacy Reimagined
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl sm:text-7xl md:text-8xl mb-6 leading-none"
          style={{ letterSpacing: "-2px" }}
        >
          Turn confusion into
          <br />
          <em style={{ color: "#10b981", fontStyle: "italic" }}>
            confident
          </em>{" "}
          action
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl mb-10 max-w-xl mx-auto font-light"
          style={{ color: "#94a3b8", lineHeight: 1.75 }}
        >
          FinPath builds you a personalized financial learning roadmap — with AI
          coaching, real-world simulations, and progress you can actually see.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <Link
            href="/signup"
            className="px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200 hover:-translate-y-1"
            style={{
              background: "#10b981",
              color: "#0a1628",
              boxShadow: "0 0 32px rgba(16,185,129,0.35)",
            }}
          >
            Start Your Journey →
          </Link>
          <Link
            href="/login"
            className="px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200 hover:-translate-y-1"
            style={{
              background: "transparent",
              color: "#10b981",
              border: "1.5px solid #10b981",
            }}
          >
            Sign In
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex gap-10 sm:gap-16 justify-center flex-wrap mt-20 pt-12"
          style={{ borderTop: "1px solid rgba(16,185,129,0.18)" }}
        >
          {stats.map((s) => (
            <div key={s.num} className="text-center">
              <div
                className="font-display text-4xl"
                style={{ color: "#10b981" }}
              >
                {s.num}
              </div>
              <div className="text-sm mt-1" style={{ color: "#94a3b8" }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
      {/* how it Works */}
      <section className="py-20 px-6 text-center">
  <h2 className="text-3xl font-bold text-white mb-10">
    How FinPath Works
  </h2>

  <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
    
    <div className="bg-white/5 p-6 rounded-xl border border-white/10">
      <h3 className="text-lg font-semibold text-emerald-400 mb-2">1. Quick Quiz</h3>
      <p className="text-gray-300 text-sm">
        Answer a few questions about your income and goals.
      </p>
    </div>

    <div className="bg-white/5 p-6 rounded-xl border border-white/10">
      <h3 className="text-lg font-semibold text-emerald-400 mb-2">2. Personalized Roadmap</h3>
      <p className="text-gray-300 text-sm">
        Get a tailored financial learning path just for you.
      </p>
    </div>

    <div className="bg-white/5 p-6 rounded-xl border border-white/10">
      <h3 className="text-lg font-semibold text-emerald-400 mb-2">3. Learn by Doing</h3>
      <p className="text-gray-300 text-sm">
        Practice with real-world financial scenarios.
      </p>
    </div>

    <div className="bg-white/5 p-6 rounded-xl border border-white/10">
      <h3 className="text-lg font-semibold text-emerald-400 mb-2">4. AI Guidance</h3>
      <p className="text-gray-300 text-sm">
        Get instant help from your financial AI coach.
      </p>
    </div>

  </div>
</section>
{/*DEMO SECTION */}
<section className="py-28 px-6 text-center relative">

  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
    Learn Through Real Scenarios
  </h2>

  <p className="text-emerald-300 text-sm mb-2">
    Simulate real financial decisions instantly
  </p>

  <p className="text-gray-400 mb-16 max-w-2xl mx-auto">
    Make financial decisions in realistic situations and instantly see their impact.
  </p>

  <div className="max-w-3xl mx-auto relative">

    {/* Glow Background */}
    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 blur-2xl opacity-40 rounded-2xl"></div>

    {/* Card */}
    <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-10 shadow-2xl">

      <p className="text-emerald-400 font-semibold mb-4 tracking-wide">
        INTERACTIVE SIMULATION
      </p>

      <h3 className="text-xl md:text-2xl text-white mb-6 font-semibold">
        You received a $2,000 bonus. What do you do?
      </h3>

      {/* BUTTONS */}
      <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">

        <button
          onClick={() => {
            const el = document.getElementById("result");
            if (el) el.innerText = "✔ Saving keeps your money safe but limits growth.";
          }}
          className="bg-gradient-to-r from-emerald-400 to-emerald-600 hover:scale-105 transition px-6 py-3 rounded-lg text-white font-medium shadow-lg"
        >
          Save It
        </button>

        <button
          onClick={() => {
            const el = document.getElementById("result");
            if (el) el.innerText = "📈 Investing can grow your money over time with some risk.";
          }}
          className="bg-gradient-to-r from-blue-400 to-blue-600 hover:scale-105 transition px-6 py-3 rounded-lg text-white font-medium shadow-lg"
        >
          Invest It
        </button>

        <button
          onClick={() => {
            const el = document.getElementById("result");
            if (el) el.innerText = "⚠ Spending gives instant satisfaction but no future benefit.";
          }}
          className="bg-gray-700 hover:bg-gray-600 hover:scale-105 transition px-6 py-3 rounded-lg text-white font-medium shadow-lg"
        >
          Spend It
        </button>

      </div>

      {/* RESULT BOX */}
      <div className="bg-white/5 border border-white/10 rounded-lg p-5 mt-4">
        <p className="text-xs text-gray-400 mb-1">AI Insight</p>
        <p id="result" className="text-white text-sm">
          Choose an option to see the impact.
        </p>
      </div>

    </div>
  </div>
</section>
    </main>
  );
}
