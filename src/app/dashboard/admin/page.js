"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function AddStaffPage() {
  const [personnelId, setPersonnelId] = useState("");
  const [fullName, setFullName] = useState("");
  const [department, setDepartment] = useState("Engineering");
  const [tier, setTier] = useState(3);
  const [roleTitle, setRoleTitle] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", msg: "" });

    const {
      data: { session },
    } = await supabase.auth.getSession();

    const res = await fetch("/api/admin/create-staff", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        personnel_id: personnelId,
        full_name: fullName,
        department,
        tier,
        role_title: roleTitle,
        password,
        accessToken: session?.access_token,
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setStatus({ type: "error", msg: data.error || "Failed to create staff." });
    } else {
      setStatus({
        type: "success",
        msg: `Account created! ${data.personnel_id} can now sign in at /login.`,
      });
      setPersonnelId("");
      setFullName("");
      setRoleTitle("");
      setPassword("");
    }
  }

  return (
    <div className="min-h-screen bg-[#050507] text-white p-6">
      <div className="max-w-xl mx-auto space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <Link
            href="/dashboard"
            className="text-xs font-mono text-white/60 hover:text-white"
          >
            ← Back to Dashboard
          </Link>
          <span className="text-xs font-mono text-[#06d6d6] uppercase tracking-wider">
            Admin Onboarding
          </span>
        </div>

        <h1 className="text-2xl font-semibold">Provision New Staff Account</h1>
        <p className="text-sm text-white/60">
          Staff will log in at <code>/login</code> strictly using their{" "}
          <strong>Personnel ID</strong> and the temporary password you assign.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-white/70 mb-1">
              Personnel ID (e.g. YFE-ENG-T301)
            </label>
            <input
              required
              value={personnelId}
              onChange={(e) => setPersonnelId(e.target.value)}
              placeholder="YFE-ENG-T301"
              className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-white/70 mb-1">
              Full Name
            </label>
            <input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Chidi Okafor"
              className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 text-sm text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-white/70 mb-1">
                Department
              </label>
              <input
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-white/70 mb-1">
                Access Tier (1–5)
              </label>
              <select
                value={tier}
                onChange={(e) => setTier(Number(e.target.value))}
                className="w-full rounded-lg bg-[#0c0c10] border border-white/15 px-3 py-2 text-sm text-white"
              >
                <option value={1}>Tier 1 (Executive / HR)</option>
                <option value={2}>Tier 2 (Lead / HR)</option>
                <option value={3}>Tier 3 (Engineer)</option>
                <option value={4}>Tier 4 (Associate)</option>
                <option value={5}>Tier 5 (Read-Only)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-white/70 mb-1">
              Role Title
            </label>
            <input
              value={roleTitle}
              onChange={(e) => setRoleTitle(e.target.value)}
              placeholder="Embedded Systems Engineer"
              className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-white/70 mb-1">
              Temporary Password (min 6 chars)
            </label>
            <input
              required
              type="password"
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 text-sm text-white"
            />
          </div>

          {status.msg && (
            <div
              className={`rounded-lg px-3 py-2 text-xs ${
                status.type === "error"
                  ? "bg-red-500/20 text-red-300 border border-red-500/40"
                  : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
              }`}
            >
              {status.msg}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#06d6d6] text-black font-semibold py-2.5 text-sm hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Create Staff Account"}
          </button>
        </form>
      </div>
    </div>
  );
}