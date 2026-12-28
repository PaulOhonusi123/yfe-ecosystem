"use client";

import Link from "next/link";
import { useState } from "react";

export default function AcademyLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setMessage(
      "Circuits & Steel (Tier 6) authentication is ready to connect to your cohort database. Contact your instructor if you haven't received your cohort credentials yet."
    );
  }

  return (
    <div className="min-h-screen bg-[#050507] text-white flex flex-col relative overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.12),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(109,40,217,0.10),transparent_40%)]" />
      <div className="pointer-events-none fixed inset-0 opacity-[0.035] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />

      <header className="h-16 border-b border-white/10 bg-black/70 backdrop-blur-md z-10">
        <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/yfe-logo.png"
              alt="YFE Embedded"
              className="h-8 w-auto object-contain"
            />
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#60a5fa] border-l border-white/15 pl-3">
              Tier 6 · Academy
            </span>
          </Link>
          <Link href="/academy" className="text-xs font-mono text-white/60 hover:text-white transition">
            ← Back to Academy
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-12 z-10">
        <div className="w-full max-w-md rounded-xl border border-white/15 bg-[#0a0a0d] p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#2563eb] via-[#60a5fa] to-[#a78bfa]" />

          <p className="font-mono text-[10px] uppercase tracking-widest text-[#60a5fa]">
            Circuits &amp; Steel · Tier 6
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            Student &amp; Client Sign In
          </h1>
          <p className="mt-2 text-sm text-white/55">
            Access cohort schedules, lab submissions, and hardware project updates.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2">
                Email Address
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@example.com"
                className="w-full bg-black border border-white/20 rounded-md px-3 py-2.5 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#60a5fa]"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black border border-white/20 rounded-md px-3 py-2.5 pr-16 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#60a5fa]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-[#60a5fa] bg-black px-1.5 py-0.5 border border-white/15 hover:text-white"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {message && (
              <p className="text-xs text-[#60a5fa] border border-[#2563eb]/30 bg-[#2563eb]/10 rounded-md px-3 py-2">
                {message}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white py-2.5 rounded-md text-sm font-medium transition"
            >
              Sign in to Academy Portal
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10 flex flex-col gap-2 text-xs text-white/45">
            <Link href="/login" className="hover:text-white">
              Internal Staff (Tiers 1–5)? Go to Staff Portal →
            </Link>
            <Link href="/vendor-login" className="hover:text-white">
              External Contractor? Go to Vendor Login →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}