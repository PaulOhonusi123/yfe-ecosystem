"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

const STAFF_ID_REGEX = /^YFE-([A-Z]{2,5})-T([1-5][AB]?)(\d{2,3})$/;
const COHORT_ID_REGEX = /^YFE-(\d{2})-([A-Z]{2,5})-T([1-5][AB]?)(\d{2,3})$/;

function parsePersonnelId(rawId) {
  const id = rawId.trim().toUpperCase();
  const staffMatch = id.match(STAFF_ID_REGEX);
  if (staffMatch) {
    return {
      valid: true,
      type: "Permanent Staff",
      department: staffMatch[1],
      tier: `T${staffMatch[2]}`,
      seq: staffMatch[3],
    };
  }
  const cohortMatch = id.match(COHORT_ID_REGEX);
  if (cohortMatch) {
    return {
      valid: true,
      type: `Cohort ('${cohortMatch[1]})`,
      department: cohortMatch[2],
      tier: `T${cohortMatch[3]}`,
      seq: cohortMatch[4],
    };
  }
  return { valid: false };
}

export default function EmployeeLogin() {
  const router = useRouter();
  const [personnelId, setPersonnelId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  const parsed = personnelId ? parsePersonnelId(personnelId) : null;

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setInfo("");

    const cleanId = personnelId.trim().toUpperCase();
    const check = parsePersonnelId(cleanId);
    if (!check.valid) {
      setError(
        "Invalid Personnel ID format. Use YFE-[DEPT]-T[TIER][SEQ] (e.g., YFE-OPS-T2001)."
      );
      return;
    }

    setLoading(true);

    const internalEmail = `${cleanId.toLowerCase()}@yfe.local`;

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: internalEmail,
      password,
    });

    setLoading(false);

    if (authError) {
      setError("Invalid Personnel ID or password.");
      return;
    }

    // Redirect to clean /dashboard — it will fetch the verified profile from Supabase
    router.push("/dashboard");
  }

  function handleForgotPassword() {
    setError("");
    setInfo(
      "Internal accounts use @yfe.local addresses. To reset your password, contact Management / IT (Tier 1 / 2-A) for a manual reset in Supabase."
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <header className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/yfe-logo.png"
              alt="YFE Embedded"
              className="h-8 w-auto object-contain"
            />
            <span className="text-xs text-white/40 font-mono border-l border-white/15 pl-3">
              Staff Portal
            </span>
          </Link>
          <Link href="/" className="text-sm text-white/60 hover:text-white">
            ← Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md border border-white/15 bg-[#0a0a0a] p-8">
          <div className="h-1 w-16 bg-gradient-to-r from-[#06d6d6] via-[#2563eb] to-[#6d28d9] mb-6" />

          <h1 className="text-2xl font-semibold tracking-tight">
            Employee Sign In
          </h1>
          <p className="mt-2 text-sm text-white/55">
            Tiers 1–5 internal access. Use your official YFE Personnel ID.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="personnelId"
                className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2"
              >
                Personnel ID
              </label>
              <input
                id="personnelId"
                type="text"
                value={personnelId}
                onChange={(e) => setPersonnelId(e.target.value.toUpperCase())}
                placeholder="YFE-OPS-T2001"
                className="w-full bg-black border border-white/20 px-3 py-2.5 text-sm font-mono text-white placeholder:text-white/25 focus:outline-none focus:border-[#06d6d6]"
              />
              {parsed && parsed.valid && (
                <p className="mt-2 text-xs text-[#06d6d6] font-mono">
                  {parsed.type} · {parsed.department} · Tier {parsed.tier}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="password"
                  className="block text-xs font-mono uppercase tracking-wider text-white/70"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-xs text-[#06d6d6] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black border border-white/20 px-3 py-2.5 pr-16 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#06d6d6]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-[#06d6d6] bg-black px-1.5 py-0.5 border border-white/15 hover:text-white"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-400 border border-red-500/30 bg-red-500/10 px-3 py-2">
                {error}
              </p>
            )}

            {info && (
              <p className="text-xs text-[#06d6d6] border border-[#06d6d6]/30 bg-[#06d6d6]/10 px-3 py-2">
                {info}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#6d28d9] hover:bg-[#5b21b6] disabled:opacity-50 text-white py-2.5 text-sm font-medium transition"
            >
              {loading ? "Verifying..." : "Sign in to Portal"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10 flex flex-col gap-2 text-xs text-white/45">
            <Link href="/academy-login" className="hover:text-white">
              Student / Client (Tier 6)? Go to Circuits &amp; Steel Login →
            </Link>
            <Link href="/vendor-login" className="hover:text-white">
              External Contractor? Go to Vendor / Work-Order Login →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}