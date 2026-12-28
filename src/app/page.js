"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [now, setNow] = useState("");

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

  const engines = [
    {
      tag: "ENGINE 01 · COMMERCIAL",
      title: "Embedded Hardware & Components",
      description:
        "Industrial-grade microcontrollers, sensor modules, power systems, and rapid PCB prototyping built for Nigerian engineers and enterprise R&D teams.",
      accent: "text-[#06d6d6]",
      badgeClass:
        "text-[#06d6d6] bg-[#06d6d6]/10 border-[#06d6d6]/30",
      hoverClass: "hover:border-[#06d6d6]/50",
      footer: "BOM Templates · Sourcing · Production",
      href: "/store",
    },
    {
      tag: "ENGINE 02 · ACADEMY",
      title: "Circuits & Steel Academy",
      description:
        "Hands-on embedded systems training, cohort labs, and hardware fabrication mentorship turning students and interns into production-ready engineers.",
      accent: "text-[#a78bfa]",
      badgeClass:
        "text-[#a78bfa] bg-[#6d28d9]/20 border-[#6d28d9]/30",
      hoverClass: "hover:border-[#a78bfa]/60",
      footer: "Cohorts · Practical Labs · Certifications",
      href: "/academy",
    },
  ];

  const portals = [
    {
      tier: "TIERS 1–5",
      title: "Employee & Operations Portal",
      description:
        "Internal RBAC dashboard, Digital Staff ID badges, Dept 06 SOPs, and quarantined HR modules.",
      href: "/login",
      accent: "text-[#06d6d6]",
      border: "border-[#06d6d6]/30 hover:border-[#06d6d6]/70",
      cta: "Sign in to Staff Portal",
    },
    {
      tier: "TIER 6",
      title: "Circuits & Steel Portal",
      description:
        "Student and client workspace for cohort schedules, lab submissions, and hardware project tracking.",
      href: "/academy-login",
      accent: "text-[#60a5fa]",
      border: "border-white/10 hover:border-[#2563eb]/60",
      cta: "Academy Login",
    },
    {
      tier: "EXTERNAL",
      title: "Vendor & Work-Order Portal",
      description:
        "Controlled access for external contractors, component suppliers, and SLA work-order updates.",
      href: "/vendor-login",
      accent: "text-[#a78bfa]",
      border: "border-white/10 hover:border-[#6d28d9]/60",
      cta: "Vendor Login",
    },
  ];

  return (
    <div className="min-h-screen bg-[#050507] text-white flex flex-col relative overflow-x-hidden">
      {/* Ambient Background Glow + Subtle Grid */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,214,214,0.09),transparent_38%),radial-gradient(circle_at_bottom_left,rgba(109,40,217,0.10),transparent_40%)]" />
      <div className="pointer-events-none fixed inset-0 opacity-[0.035] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Top Navigation */}
      <header className="h-16 border-b border-white/10 bg-black/70 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/yfe-logo.png"
              alt="YFE Embedded"
              className="h-8 w-auto object-contain"
            />
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-wider text-white/45 border-l border-white/15 pl-3">
              RC: 8754319
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-mono uppercase tracking-wider text-white/55">
            <a href="#engines" className="hover:text-white transition">
              Divisions
            </a>
            <a href="#portals" className="hover:text-white transition">
              Portals
            </a>
            <span className="text-white/25">|</span>
            <span className="text-white/40">{now || "SYNCING..."}</span>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 rounded-md bg-white text-black text-xs font-semibold hover:bg-white/90 transition"
            >
              Staff Login
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 space-y-16 z-10">
        {/* Hero Section */}
        <section className="grid lg:grid-cols-3 gap-6 items-stretch">
          <div className="lg:col-span-2 rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#06d6d6] via-[#2563eb] to-[#6d28d9]" />
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-[#06d6d6]/25 bg-[#06d6d6]/10 font-mono text-[10px] uppercase tracking-widest text-[#06d6d6]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#06d6d6]" />
                Dual-Engine Engineering Ecosystem
              </div>

              <h1 className="mt-5 text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">
                Hardware built for industry.{" "}
                <span className="bg-gradient-to-r from-[#06d6d6] via-[#60a5fa] to-[#a78bfa] bg-clip-text text-transparent">
                  Engineers built to last.
                </span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-white/60 max-w-xl leading-relaxed">
                YFE Embedded combines commercial embedded hardware and component
                supply with the Circuits &amp; Steel Academy—unified under one
                secure, role-gated access portal.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/login"
                className="px-5 py-2.5 rounded-md bg-[#6d28d9] hover:bg-[#5b21b6] text-white text-xs font-semibold transition"
              >
                Access Staff Portal →
              </Link>
              <a
                href="#engines"
                className="px-5 py-2.5 rounded-md border border-white/15 bg-white/[0.03] text-white text-xs font-medium hover:border-white/30 transition"
              >
                Explore Divisions
              </a>
            </div>
          </div>

          {/* Right System Overview Card */}
          <div className="rounded-xl border border-white/15 bg-[#0a0a0d] p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#06d6d6]/10 blur-2xl" />
            <div className="relative">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                  Ecosystem Status
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  ONLINE
                </span>
              </div>

              <div className="space-y-4">
                {[
                  { label: "Entity", value: "YFE Embedded" },
                  { label: "Registration", value: "RC: 8754319" },
                  { label: "Architecture", value: "Dual-Engine Portal" },
                  { label: "Security", value: "Supabase Auth + RLS" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between text-xs border-b border-white/5 pb-2.5"
                  >
                    <span className="font-mono text-white/40 uppercase tracking-wider text-[10px]">
                      {row.label}
                    </span>
                    <span className="font-mono text-white/90">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between relative">
              <span className="font-mono text-[10px] uppercase tracking-wider text-white/40">
                Lagos, Nigeria
              </span>
              <span className="font-mono text-[11px] text-[#06d6d6]">
                {now || "WAT"}
              </span>
            </div>
          </div>
        </section>

        {/* Stat Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: "Core Engines",
              value: "02",
              sub: "Commercial + Academy",
              accent: "text-[#06d6d6]",
            },
            {
              label: "Access Tiers",
              value: "T1–T6",
              sub: "Role-based clearance",
              accent: "text-white",
            },
            {
              label: "Data Isolation",
              value: "RLS",
              sub: "PostgreSQL enforced",
              accent: "text-[#a78bfa]",
            },
            {
              label: "RC Number",
              value: "8754319",
              sub: "Verified entity",
              accent: "text-white",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-white/10 bg-[#0a0a0d]/80 p-4 hover:border-white/20 transition"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                {stat.label}
              </p>
              <p
                className={`mt-2 text-2xl font-mono font-semibold ${stat.accent}`}
              >
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-white/45">{stat.sub}</p>
            </div>
          ))}
        </section>

        {/* Dual-Engine Section */}
        <section id="engines" className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs text-white/45 uppercase tracking-widest">
              Core Divisions
            </p>
            <span className="font-mono text-[11px] text-white/35">
              Dual-Engine Architecture
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {engines.map((engine) => (
              <Link
                key={engine.title}
                href={engine.href}
                className={`group rounded-xl border border-white/10 bg-[#0a0a0d] p-7 transition flex flex-col justify-between ${engine.hoverClass}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded border ${engine.badgeClass}`}
                    >
                      {engine.tag}
                    </span>
                    <span
                      className={`text-sm group-hover:translate-x-1 transition ${engine.accent}`}
                    >
                      →
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold tracking-tight">
                    {engine.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-white/60 leading-relaxed">
                    {engine.description}
                  </p>
                </div>
                <p className="mt-6 pt-4 border-t border-white/10 font-mono text-[11px] text-white/40">
                  {engine.footer}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Access Portals Section */}
        <section id="portals" className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs text-white/45 uppercase tracking-widest">
              Access Gateways
            </p>
            <span className="font-mono text-[11px] text-white/35">
              Select your clearance tier
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {portals.map((portal) => (
              <Link
                key={portal.title}
                href={portal.href}
                className={`group rounded-xl border bg-[#0a0a0d] p-6 transition flex flex-col justify-between ${portal.border}`}
              >
                <div>
                  <p
                    className={`font-mono text-[10px] uppercase tracking-widest mb-2 ${portal.accent}`}
                  >
                    {portal.tier}
                  </p>
                  <h3 className="text-base font-semibold tracking-tight">
                    {portal.title}
                  </h3>
                  <p className="mt-2 text-xs text-white/55 leading-relaxed">
                    {portal.description}
                  </p>
                </div>
                <p
                  className={`mt-6 font-mono text-xs flex items-center gap-1.5 ${portal.accent}`}
                >
                  {portal.cta}
                  <span className="group-hover:translate-x-1 transition">
                    →
                  </span>
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/70 z-10">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-white/40">
          <p>© 2026 YFE Embedded (RC: 8754319)</p>
          <p>All internal access strictly enforced via Row-Level Security</p>
        </div>
      </footer>
    </div>
  );
}