"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Nav({ score = 50 }: { score?: number }) {
  const router = useRouter();

  const logout = () => {
    ["fp_token","fp_email","fp_roadmap","fp_onboarding","fp_score","fp_completed","fp_current_lesson"]
      .forEach((k) => localStorage.removeItem(k));
    router.push("/");
  };

  return (
    <nav
      className="flex items-center justify-between px-6 sm:px-10 py-4 sticky top-0 z-50"
      style={{
        background: "rgba(10,22,40,0.85)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(16,185,129,0.15)",
      }}
    >
      <Link href="/dashboard" className="font-display text-xl" style={{ color: "#10b981" }}>
        FinPath
      </Link>

      <div className="flex items-center gap-3 sm:gap-4">
        {/* Score pill */}
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold"
          style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)" }}
        >
          <span className="w-2 h-2 rounded-full" style={{ background: "#10b981", animation: "pulse 2s infinite" }} />
          <span style={{ color: "#10b981" }}>{score} pts</span>
        </div>

        <Link href="/dashboard"  className="text-sm hidden sm:block hover:text-white transition-colors" style={{ color: "#94a3b8" }}>Dashboard</Link>
        <Link href="/simulation" className="text-sm hidden sm:block hover:text-white transition-colors" style={{ color: "#94a3b8" }}>Simulate</Link>

        <button
          onClick={logout}
          className="text-sm px-4 py-2 rounded-xl transition-all hover:opacity-80"
          style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8" }}
        >
          Sign Out
        </button>
      </div>
    </nav>
  );
}
