"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [notice, setNotice]     = useState("");
  const [loading, setLoading]   = useState(false);

  useEffect(() => {
    if (params.get("registered")) setNotice("Account created! Sign in to continue.");
  }, [params]);

  const handleLogin = async () => {
    setError("");
    if (!email || !password) { setError("Please enter your email and password."); return; }
    setLoading(true);
    try {
      // BUG FIX #10 — Content-Type header
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Invalid email or password."); return; }

      localStorage.setItem("fp_token", data.token);
      localStorage.setItem("fp_email", email.toLowerCase());

      // BUG FIX #4 — original always pushed to /onboarding even if roadmap existed
      const existingRoadmap = localStorage.getItem("fp_roadmap");
      if (existingRoadmap && existingRoadmap !== "null") {
        router.push("/dashboard");
      } else {
        router.push("/onboarding");
      }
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
          <h1 className="font-display text-4xl mb-2">Welcome back</h1>
          <p className="text-sm mb-8" style={{ color: "#94a3b8" }}>
            Sign in to continue your journey.
          </p>

          {notice && (
            <div
              className="mb-5 p-3 rounded-xl text-sm"
              style={{
                background: "rgba(16,185,129,0.1)",
                border: "1px solid rgba(16,185,129,0.3)",
                color: "#6ee7b7",
              }}
            >
              {notice}
            </div>
          )}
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
            { label: "Email",    val: email,    set: setEmail,    type: "email",    ph: "you@example.com" },
            { label: "Password", val: password, set: setPassword, type: "password", ph: "Your password" },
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
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              />
            </div>
          ))}

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full mt-4 py-4 rounded-xl font-semibold text-base transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: "#10b981",
              color: "#0a1628",
              boxShadow: "0 0 24px rgba(16,185,129,0.3)",
            }}
          >
            {loading ? "Signing in…" : "Sign In"}
          </button>

          <p className="text-center text-sm mt-6" style={{ color: "#94a3b8" }}>
            No account?{" "}
            <Link
              href="/signup"
              className="underline"
              style={{ color: "#10b981" }}
            >
              Sign up free
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
