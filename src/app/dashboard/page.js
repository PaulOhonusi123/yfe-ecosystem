"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [now, setNow] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      setNow(
        new Date().toLocaleTimeString("en-NG", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }) + " WAT"
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    async function loadSessionAndProfile() {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        router.replace("/login");
        return;
      }

      const { data: staffProfile, error: profileError } = await supabase
        .from("profiles")
        .select("personnel_id, full_name, department, tier")
        .eq("id", user.id)
        .single();

      if (profileError || !staffProfile) {
        await supabase.auth.signOut();
        router.replace("/login");
        return;
      }

      setProfile(staffProfile);
      setLoading(false);
    }

    loadSessionAndProfile();
  }, [router]);

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.replace("/login");
  }

  function handleCopyId() {
    if (!profile) return;
    navigator.clipboard.writeText(profile.personnel_id);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050507] text-white flex flex-col items-center justify-center gap-3">
        <div className="h-8 w-8 rounded-full border-2 border-white/15 border-t-[#06d6d6] animate-spin" />
        <p className="font-mono text-xs tracking-widest uppercase text-white/50">
          Verifying clearance...
        </p>
      </div>
    );
  }

  const { personnel_id: id, full_name: fullName, department: dept, tier } =
    profile;
  const isExecutive = tier === "T1" || tier === "T2" || tier === "T2A";
  const isBoard = tier === "T2B" || isExecutive;

  const docs = [
    {
      code: "POL-OPS-HB-001",
      name: "Company Handbook",
      category: "Governance",
      updated: "Rev 2.4",
    },
    {
      code: "POL-OPS-COC-001",
      name: "Code of Conduct",
      category: "Compliance",
      updated: "Rev 1.8",
    },
    {
      code: "TMP-OPS-BOM-001",
      name: "Master Bill of Materials (BOM) Template",
      category: "Engineering",
      updated: "Rev 3.1",
    },
    {
      code: "FORM-HR-002",
      name: "Month-1 Intern Probation Evaluation Form",
      category: "HR / Board",
      updated: "Rev 1.2",
    },
  ];

  const activity = [
    {
      title: "Authenticated session established",
      meta: `Supabase Auth · Clearance ${tier}`,
      time: "Just now",
      dot: "bg-[#06d6d6]",
    },
    {
      title: "Dept 06 SOPs synced (Read-Only)",
      meta: "4 active documents verified",
      time: "Today",
      dot: "bg-[#2563eb]",
    },
    {
      title: "HR Quarantine RLS policy active",
      meta: isExecutive
        ? "Access granted (Tier 1 / 2-A)"
        : "Locked (Requires Tier 1 / 2-A)",
      time: "Enforced",
      dot: isExecutive ? "bg-[#a78bfa]" : "bg-white/30",
    },
  ];

  return (
    <div className="min-h-screen bg-[#050507] text-white flex relative overflow-x-hidden">
      {/* Subtle Background Ambient Glow + Grid */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,214,214,0.08),transparent_38%),radial-gradient(circle_at_bottom_left,rgba(109,40,217,0.09),transparent_40%)]" />
      <div className="pointer-events-none fixed inset-0 opacity-[0.035] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Left Sidebar (Desktop) */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-white/10 bg-black/70 backdrop-blur-md z-10">
        <div className="h-16 px-6 flex items-center gap-3 border-b border-white/10">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/yfe-logo.png"
              alt="YFE Embedded"
              className="h-7 w-auto object-contain"
            />
            <span className="font-mono text-[11px] uppercase tracking-wider text-white/45 border-l border-white/15 pl-3">
              Portal
            </span>
          </Link>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 text-sm">
          <p className="px-3 mb-2 font-mono text-[10px] uppercase tracking-widest text-white/35">
            Navigation
          </p>
          <a
            href="#overview"
            className="flex items-center justify-between px-3 py-2.5 rounded-md bg-white/[0.06] border border-white/10 text-white font-medium"
          >
            <span>Overview</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#06d6d6]" />
          </a>
          <a
            href="#workspaces"
            className="flex items-center justify-between px-3 py-2.5 rounded-md text-white/60 hover:text-white hover:bg-white/[0.04] transition"
          >
            <span>Workspaces</span>
            <span className="font-mono text-[10px] text-white/35">
              {isExecutive ? "03" : isBoard ? "02" : "01"}
            </span>
          </a>
          <a
            href="#policies"
            className="flex items-center justify-between px-3 py-2.5 rounded-md text-white/60 hover:text-white hover:bg-white/[0.04] transition"
          >
            <span>Dept 06 SOPs</span>
            <span className="font-mono text-[10px] text-white/35">04</span>
          </a>
          {isExecutive && (
            <Link
              href="/dashboard/hr"
              className="flex items-center justify-between px-3 py-2.5 rounded-md text-[#a78bfa] hover:bg-[#6d28d9]/15 border border-transparent hover:border-[#6d28d9]/30 transition"
            >
              <span>HR Quarantine</span>
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#6d28d9]/20">
                T1/2A
              </span>
            </Link>
          )}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3.5">
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              SYSTEM ONLINE
            </div>
            <p className="mt-1.5 font-mono text-[11px] text-white/45">
              RC: 8754319 · {now || "SYNCING..."}
            </p>
          </div>
          <button
            onClick={handleSignOut}
            className="mt-3 w-full py-2 rounded-md border border-white/10 text-xs font-mono text-white/60 hover:text-white hover:border-white/25 hover:bg-white/[0.04] transition"
          >
            Sign out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 z-10">
        {/* Top Bar */}
        <header className="h-16 border-b border-white/10 bg-black/60 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <Link href="/" className="lg:hidden">
              <img
                src="/yfe-logo.png"
                alt="YFE Embedded"
                className="h-7 w-auto object-contain"
              />
            </Link>
            <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-white/45">
              <span>YFE EMBEDDED</span>
              <span>/</span>
              <span className="text-white">STAFF DASHBOARD</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline font-mono text-xs text-white/45 px-2.5 py-1 rounded border border-white/10 bg-white/[0.02]">
              {now}
            </span>
            <button
              onClick={handleCopyId}
              className="font-mono text-xs px-2.5 py-1 rounded border border-[#06d6d6]/30 bg-[#06d6d6]/10 text-[#06d6d6] hover:bg-[#06d6d6]/20 transition"
              title="Click to copy Personnel ID"
            >
              {copied ? "COPIED" : id}
            </button>
            <button
              onClick={handleSignOut}
              className="lg:hidden text-xs font-mono text-white/60 hover:text-white"
            >
              Sign out
            </button>
          </div>
        </header>

        <main
          id="overview"
          className="flex-1 max-w-6xl w-full mx-auto px-6 py-8 space-y-8"
        >
            {/* Mobile Quick Navigation (Visible on Phones & Tablets) */}
<div className="flex lg:hidden items-center gap-2 overflow-x-auto pb-3 mb-4 border-b border-white/10">
  <Link
    href="/dashboard"
    className="shrink-0 px-3 py-1.5 rounded-lg bg-white/10 text-xs font-medium text-white"
  >
    Overview
  </Link>

  {/* Show Quarantined HR on mobile for Tier 1 & Tier 2-A */}
  {isExecutive && (
    <Link
      href="/dashboard/hr"
      className="shrink-0 px-3 py-1.5 rounded-lg bg-[#a78bfa]/20 border border-[#a78bfa]/40 text-xs font-medium text-[#a78bfa]"
    >
      HR Quarantine (T1 / T2-A)
    </Link>
  )}
</div>
          {/* Hero Row: Welcome + Digital Staff Badge */}
          <section className="grid lg:grid-cols-3 gap-6 items-stretch">
            <div className="lg:col-span-2 rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-7 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#06d6d6] via-[#2563eb] to-[#6d28d9]" />
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-[#06d6d6]/25 bg-[#06d6d6]/10 font-mono text-[10px] uppercase tracking-widest text-[#06d6d6]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#06d6d6]" />
                  Verified Session · Tiers 1–5
                </div>
                <h1 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
                  Welcome back, {fullName || id}
                </h1>
                <p className="mt-2 text-sm text-white/60 max-w-xl leading-relaxed">
                  Cleared for department{" "}
                  <span className="text-white font-mono">{dept}</span> at level{" "}
                  <span className="text-white font-mono">{tier}</span>. All
                  policies and operational templates below are strictly enforced
                  by database Row-Level Security.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#workspaces"
                  className="px-4 py-2 rounded-md bg-white text-black text-xs font-semibold hover:bg-white/90 transition"
                >
                  Open Workspaces
                </a>
                <a
                  href="#policies"
                  className="px-4 py-2 rounded-md border border-white/15 bg-white/[0.03] text-white text-xs font-medium hover:border-white/30 transition"
                >
                  View Dept 06 SOPs
                </a>
              </div>
            </div>

            {/* Digital Staff ID Badge */}
            <div className="rounded-xl border border-white/15 bg-[#0a0a0d] p-6 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#06d6d6]/10 blur-2xl" />
              <div className="relative">
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                    Digital Staff ID
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#06d6d6]/15 text-[#06d6d6] border border-[#06d6d6]/30">
                    {tier}
                  </span>
                </div>
                <p className="font-mono text-xl font-semibold tracking-tight">
                  {id}
                </p>
                <p className="text-xs text-white/55 mt-1">
                  {fullName} · Dept {dept}
                </p>
                <p className="text-[11px] font-mono text-white/35 mt-0.5">
                  YFE Embedded · RC: 8754319
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between relative">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-white/40">
                    Access Status
                  </p>
                  <p className="text-xs font-mono text-emerald-400 mt-0.5">
                    Active · QR Ready
                  </p>
                </div>
                <div className="h-11 w-11 rounded border border-white/20 bg-white/[0.04] grid grid-cols-3 gap-0.5 p-1.5">
                  <div className="bg-[#06d6d6]" />
                  <div className="bg-transparent" />
                  <div className="bg-white/85" />
                  <div className="bg-transparent" />
                  <div className="bg-white/85" />
                  <div className="bg-transparent" />
                  <div className="bg-white/85" />
                  <div className="bg-white/85" />
                  <div className="bg-[#6d28d9]" />
                </div>
              </div>
            </div>
          </section>

          {/* Operational Stat Strip */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: "Clearance Tier",
                value: tier,
                sub: isExecutive ? "Executive Access" : "Standard Staff",
                accent: "text-[#06d6d6]",
              },
              {
                label: "Workspaces",
                value: isExecutive ? "03" : isBoard ? "02" : "01",
                sub: "Authorized modules",
                accent: "text-white",
              },
              {
                label: "Dept 06 SOPs",
                value: "04",
                sub: "Read-only verified",
                accent: "text-white",
              },
              {
                label: "HR Quarantine",
                value: isExecutive ? "OPEN" : "LOCKED",
                sub: "RLS protected",
                accent: isExecutive ? "text-[#a78bfa]" : "text-white/45",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-white/10 bg-[#0a0a0d]/80 p-4 hover:border-white/20 transition"
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                  {stat.label}
                </p>
                <p className={`mt-2 text-2xl font-mono font-semibold ${stat.accent}`}>
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-white/45">{stat.sub}</p>
              </div>
            ))}
          </section>

          {/* Workspaces Grid */}
          <section id="workspaces">
            <div className="flex items-center justify-between mb-4">
              <p className="font-mono text-xs text-white/45 uppercase tracking-widest">
                Authorized Workspaces
              </p>
              <span className="font-mono text-[11px] text-white/35">
                Filtered by {tier}
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {isExecutive && (
                <Link
                  href="/dashboard/hr"
                  className="group rounded-xl border border-[#6d28d9]/40 bg-gradient-to-br from-[#6d28d9]/15 to-[#0a0a0d] p-6 hover:border-[#a78bfa]/70 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#a78bfa] px-2 py-0.5 rounded bg-[#6d28d9]/20 border border-[#6d28d9]/30">
                        Tier 1 / 2-A Only
                      </span>
                      <span className="text-[#a78bfa] text-sm group-hover:translate-x-1 transition">
                        →
                      </span>
                    </div>
                    <h2 className="font-semibold text-sm tracking-tight">
                      01_MANAGEMENT_&_GOVERNANCE
                    </h2>
                    <p className="mt-2 text-xs text-white/60 leading-relaxed">
                      Quarantined HR dossiers, payroll, CAC filings &amp; vendor
                      SLAs (OD Works).
                    </p>
                  </div>
                  <p className="mt-5 font-mono text-[10px] text-[#a78bfa]/80">
                    Supabase RLS: hr_confidential
                  </p>
                </Link>
              )}

              {isBoard && (
                <div className="group rounded-xl border border-white/10 bg-[#0a0a0d] p-6 hover:border-[#2563eb]/50 transition flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#60a5fa] px-2 py-0.5 rounded bg-[#2563eb]/15 border border-[#2563eb]/30">
                        Tier 2-B / Board
                      </span>
                      <span className="text-white/30 text-sm group-hover:text-white group-hover:translate-x-1 transition">
                        →
                      </span>
                    </div>
                    <h2 className="font-semibold text-sm tracking-tight">
                      Executive Strategy &amp; Probation
                    </h2>
                    <p className="mt-2 text-xs text-white/60 leading-relaxed">
                      Board roadmaps, division controls &amp; Month-1 intern
                      scoring (FORM-HR-002).
                    </p>
                  </div>
                  <p className="mt-5 font-mono text-[10px] text-white/35">
                    Status: Active Module
                  </p>
                </div>
              )}

              <a
                href="#policies"
                className="group rounded-xl border border-white/10 bg-[#0a0a0d] p-6 hover:border-[#06d6d6]/50 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#06d6d6] px-2 py-0.5 rounded bg-[#06d6d6]/10 border border-[#06d6d6]/30">
                      Dept 06 · Read-Only
                    </span>
                    <span className="text-white/30 text-sm group-hover:text-[#06d6d6] group-hover:translate-x-1 transition">
                      →
                    </span>
                  </div>
                  <h2 className="font-semibold text-sm tracking-tight">
                    06_OPERATIONS_&_SOPS
                  </h2>
                  <p className="mt-2 text-xs text-white/60 leading-relaxed">
                    Company Handbook (POL-OPS-HB-001), Code of Conduct &amp;
                    blank templates.
                  </p>
                </div>
                <p className="mt-5 font-mono text-[10px] text-white/35">
                  4 Verified Documents
                </p>
              </a>
            </div>
          </section>

          {/* Bottom Split: Dept 06 SOPs + Activity Feed */}
          <section id="policies" className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 rounded-xl border border-white/10 bg-[#0a0a0d] p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="font-mono text-xs text-white/45 uppercase tracking-widest">
                  Operations &amp; Policies (Read-Only)
                </p>
                <span className="font-mono text-[10px] text-[#06d6d6]">
                  DEPT 06
                </span>
              </div>
              <div className="divide-y divide-white/10 text-sm">
                {docs.map((doc) => (
                  <div
                    key={doc.code}
                    className="py-3.5 px-2 -mx-2 rounded-md flex items-center justify-between gap-4 hover:bg-white/[0.03] transition"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{doc.name}</p>
                      <p className="text-xs text-white/40 mt-0.5">
                        {doc.category} · {doc.updated}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] px-2 py-1 rounded border border-white/10 bg-black text-white/55">
                      {doc.code}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Session Activity Feed */}
            <div className="rounded-xl border border-white/10 bg-[#0a0a0d] p-6">
              <p className="font-mono text-xs text-white/45 uppercase tracking-widest mb-4">
                Security &amp; Activity
              </p>
              <div className="space-y-5">
                {activity.map((item) => (
                  <div key={item.title} className="flex gap-3">
                    <span
                      className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${item.dot}`}
                    />
                    <div>
                      <p className="text-xs font-medium text-white">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-white/45 mt-0.5">
                        {item.meta}
                      </p>
                      <p className="text-[10px] font-mono text-white/30 mt-1">
                        {item.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}