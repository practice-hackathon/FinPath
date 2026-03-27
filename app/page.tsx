"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const stats = [
  { num: "60%",  label: "of adults lack basic financial literacy" },
  { num: "5–7",  label: "personalized modules per user" },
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
    </main>
  );
}
