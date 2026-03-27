"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Signup() {
  const router = useRouter();
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm]   = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const handleSignup = async () => {
    setError("");
    // BUG FIX #8 — original had zero client-side validation
    if (!email || !password || !confirm) { setError("Please fill in all fields."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("Please enter a valid email."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (password !== confirm) { setError("Passwords do not match."); return; }

    setLoading(true);
    try {
      // BUG FIX #10 — original fetch calls were missing Content-Type header
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Signup failed."); return; }
      router.push("/login?registered=true");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1.5px solid rgba(255,255,255,0.1)",
  };

  return (
    <main
      className="min-h-screen flex items-center justify-center px-6 py-12"
      style={{
        background:
          "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(16,185,129,0.08) 0%, transparent 70%)",
      }}
    >
      <div className="w-full max-w-md animate-fadeup">
        <div
          className="rounded-2xl p-8 sm:p-10"
          style={{
            background: "rgba(17,34,64,0.9)",
            border: "1px solid rgba(16,185,129,0.2)",
            backdropFilter: "blur(12px)",
          }}
        >
          <Link
            href="/"
            className="block font-display text-xl mb-8"
            style={{ color: "#10b981" }}
          >
            ← FinPath
          </Link>
          <h1 className="font-display text-4xl mb-2">Create account</h1>
          <p className="text-sm mb-8" style={{ color: "#94a3b8" }}>
            Your financial journey starts here.
          </p>

          {error && (
            <div
              className="mb-5 p-3 rounded-xl text-sm"
              style={{
                background: "rgba(239,68,68,0.1)",
                border: "1px solid rgba(239,68,68,0.3)",
                color: "#fca5a5",
              }}
            >
              {error}
            </div>
          )}

          {[
            { label: "Email",            val: email,    set: setEmail,    type: "email",    ph: "you@example.com" },
            { label: "Password",         val: password, set: setPassword, type: "password", ph: "Min 6 characters" },
            { label: "Confirm Password", val: confirm,  set: setConfirm,  type: "password", ph: "Repeat password" },
          ].map((f) => (
            <div key={f.label} className="mb-4">
              <label
                className="block text-xs font-medium mb-2 uppercase tracking-widest"
                style={{ color: "#cbd5e1" }}
              >
                {f.label}
              </label>
              <input
                type={f.type}
                className="w-full rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none transition-all"
                style={inputStyle}
                placeholder={f.ph}
                value={f.val}
                onChange={(e) => f.set(e.target.value)}
                onFocus={(e) => (e.target.style.borderColor = "#10b981")}
                onBlur={(e) =>
                  (e.target.style.borderColor = "rgba(255,255,255,0.1)")
                }
                onKeyDown={(e) => e.key === "Enter" && handleSignup()}
              />
            </div>
          ))}

          <button
            onClick={handleSignup}
            disabled={loading}
            className="w-full mt-4 py-4 rounded-xl font-semibold text-base transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: "#10b981",
              color: "#0a1628",
              boxShadow: "0 0 24px rgba(16,185,129,0.3)",
            }}
          >
            {loading ? "Creating account…" : "Create Account"}
          </button>

          <p className="text-center text-sm mt-6" style={{ color: "#94a3b8" }}>
            Already have an account?{" "}
            <Link
              href="/login"
              className="underline"
              style={{ color: "#10b981" }}
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
