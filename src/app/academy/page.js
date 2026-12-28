"use client";

import Link from "next/link";
import { useState } from "react";

const TRACKS = [
  {
    code: "CS-101",
    level: "Beginner · 6 Weeks",
    title: "Embedded Foundations & C/C++",
    description:
      "Start from zero and build working microcontroller circuits using ESP32 and STM32—covering digital I/O, PWM, UART, I2C, and debugging with a logic analyzer.",
    modules: [
      "Electronics & Breadboarding Fundamentals",
      "Embedded C/C++ & Register Thinking",
      "Sensor Interfacing (I2C / SPI / ADC)",
      "Final Build: Automated Environment Node",
    ],
    accent: "text-[#06d6d6]",
    badge: "text-[#06d6d6] bg-[#06d6d6]/10 border-[#06d6d6]/30",
    hover: "hover:border-[#06d6d6]/50",
  },
  {
    code: "CS-201",
    level: "Intermediate · 8 Weeks",
    title: "PCB Design & Hardware Fabrication",
    description:
      "Move from messy breadboards to production-ready boards. Learn schematic capture, 2- and 4-layer PCB layout, power integrity, DFM checks, and SMD soldering.",
    modules: [
      "Schematic Capture & BOM Engineering",
      "KiCad Multi-Layer Layout & Ground Planes",
      "Power Supply Design & BMS Integration",
      "Assembly, Reflow & Enclosure Prototyping",
    ],
    accent: "text-[#60a5fa]",
    badge: "text-[#60a5fa] bg-[#2563eb]/15 border-[#2563eb]/30",
    hover: "hover:border-[#2563eb]/60",
  },
  {
    code: "CS-301",
    level: "Advanced · 10 Weeks",
    title: "Industrial IoT & Firmware Systems",
    description:
      "Architect reliable field-deployed devices with FreeRTOS, MQTT/HTTP telemetry, OTA updates, watchdog recovery, and real-time cloud dashboards.",
    modules: [
      "FreeRTOS Tasks, Queues & Concurrency",
      "Secure Wi-Fi / BLE / GSM Telemetry",
      "Power Optimization & Battery Budgeting",
      "Capstone: Production Field Gateway",
    ],
    accent: "text-[#a78bfa]",
    badge: "text-[#a78bfa] bg-[#6d28d9]/20 border-[#6d28d9]/30",
    hover: "hover:border-[#a78bfa]/60",
  },
];

export default function AcademyPage() {
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", background: "" });

  function openApply(track) {
    setSelectedTrack(track);
    setSubmitted(false);
  }

  function closeModal() {
    setSelectedTrack(null);
    if (submitted) {
      setSubmitted(false);
      setForm({ name: "", email: "", phone: "", background: "" });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-[#050507] text-white flex flex-col relative overflow-x-hidden">
      {/* Ambient Background Glow + Subtle Grid */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(109,40,217,0.12),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(6,214,214,0.08),transparent_40%)]" />
      <div className="pointer-events-none fixed inset-0 opacity-[0.035] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Top Navigation */}
      <header className="h-16 border-b border-white/10 bg-black/70 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/yfe-logo.png"
                alt="YFE Embedded"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <span className="text-white/20">/</span>
            <span className="font-mono text-xs text-[#a78bfa] uppercase tracking-wider">
              Circuits &amp; Steel
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/store"
              className="hidden sm:inline font-mono text-xs text-white/55 hover:text-white transition"
            >
              Store
            </Link>
            <Link
              href="/academy-login"
              className="px-4 py-2 rounded-md bg-white text-black text-xs font-semibold hover:bg-white/90 transition"
            >
              Student Login
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-10 space-y-12 z-10">
        {/* Hero Banner */}
        <section className="rounded-xl border border-[#6d28d9]/40 bg-gradient-to-br from-[#6d28d9]/15 to-[#0a0a0d] p-8 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#6d28d9] via-[#2563eb] to-[#06d6d6]" />
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-[#a78bfa]/30 bg-[#6d28d9]/20 font-mono text-[10px] uppercase tracking-widest text-[#a78bfa]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a78bfa]" />
              Engine 02 · Hardware Training &amp; Cohorts
            </div>
            <h1 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">
              Circuits &amp; Steel{" "}
              <span className="bg-gradient-to-r from-[#a78bfa] via-[#60a5fa] to-[#06d6d6] bg-clip-text text-transparent">
                Academy
              </span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/60 leading-relaxed">
              Practical embedded systems, PCB fabrication, and industrial IoT
              cohorts built inside YFE Embedded. No fluff—real boards, real
              instrumentation, and production mentorship.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={() => openApply(TRACKS[0])}
                className="px-5 py-2.5 rounded-md bg-[#6d28d9] hover:bg-[#5b21b6] text-white text-xs font-semibold transition"
              >
                Apply for Next Cohort →
              </button>
              <a
                href="#tracks"
                className="px-5 py-2.5 rounded-md border border-white/15 bg-white/[0.03] text-white text-xs font-medium hover:border-white/30 transition"
              >
                View Curriculum Tracks
              </a>
            </div>
          </div>
        </section>

        {/* Stat Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Training Tracks", value: "03", sub: "Beginner to Advanced", accent: "text-[#a78bfa]" },
            { label: "Lab Format", value: "100%", sub: "Hands-on hardware", accent: "text-white" },
            { label: "Cohort ID", value: "T6", sub: "Portal access included", accent: "text-[#06d6d6]" },
            { label: "Location", value: "Lagos", sub: "In-person & hybrid labs", accent: "text-white" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-white/10 bg-[#0a0a0d]/80 p-4"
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

        {/* Tracks Grid */}
        <section id="tracks" className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs text-white/45 uppercase tracking-widest">
              Curriculum Tracks
            </p>
            <span className="font-mono text-[11px] text-white/35">
              Select a track to apply
            </span>
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            {TRACKS.map((track) => (
              <div
                key={track.code}
                className={`rounded-xl border border-white/10 bg-[#0a0a0d] p-6 flex flex-col justify-between transition ${track.hover}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border ${track.badge}`}>
                      {track.code}
                    </span>
                    <span className="font-mono text-[11px] text-white/45">
                      {track.level}
                    </span>
                  </div>
                  <h2 className="text-lg font-semibold tracking-tight">
                    {track.title}
                  </h2>
                  <p className="mt-2 text-xs text-white/60 leading-relaxed">
                    {track.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                    {track.modules.map((mod) => (
                      <li
                        key={mod}
                        className="text-xs text-white/70 flex items-start gap-2"
                      >
                        <span className={`font-mono ${track.accent}`}>•</span>
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => openApply(track)}
                  className="mt-6 w-full py-2.5 rounded-md border border-white/15 bg-white/[0.03] hover:bg-white hover:text-black text-xs font-mono transition"
                >
                  Apply for {track.code} →
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Application Modal */}
      {selectedTrack && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-xl border border-white/15 bg-[#0a0a0d] p-6 relative">
            <button
              onClick={closeModal}
              className="absolute right-4 top-4 text-xs font-mono text-white/45 hover:text-white"
            >
              ✕ Close
            </button>

            {submitted ? (
              <div className="py-6 text-center space-y-3">
                <div className="mx-auto h-10 w-10 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  ✓
                </div>
                <h2 className="text-lg font-semibold">Application Received</h2>
                <p className="text-xs text-white/60 leading-relaxed">
                  Thanks, <span className="text-white">{form.name}</span>. Your
                  interest in{" "}
                  <span className="font-mono text-[#a78bfa]">
                    {selectedTrack.code} · {selectedTrack.title}
                  </span>{" "}
                  has been recorded. We&apos;ll reach out to{" "}
                  <span className="text-white">{form.email}</span> with cohort
                  dates.
                </p>
                <button
                  onClick={closeModal}
                  className="mt-4 px-5 py-2 rounded-md bg-white text-black text-xs font-semibold hover:bg-white/90 transition"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#a78bfa]">
                  Cohort Application · {selectedTrack.code}
                </p>
                <h2 className="mt-1 text-xl font-semibold">
                  {selectedTrack.title}
                </h2>

                <form onSubmit={handleSubmit} className="mt-5 space-y-3">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-white/50 mb-1">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full bg-black border border-white/15 rounded-md px-3 py-2 text-xs text-white focus:outline-none focus:border-[#a78bfa]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-white/50 mb-1">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full bg-black border border-white/15 rounded-md px-3 py-2 text-xs text-white focus:outline-none focus:border-[#a78bfa]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-white/50 mb-1">
                      Phone / WhatsApp
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+234 ..."
                      className="w-full bg-black border border-white/15 rounded-md px-3 py-2 text-xs text-white focus:outline-none focus:border-[#a78bfa]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-white/50 mb-1">
                      Experience Level (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={form.background}
                      onChange={(e) =>
                        setForm({ ...form, background: e.target.value })
                      }
                      placeholder="e.g., Complete beginner / built Arduino projects"
                      className="w-full bg-black border border-white/15 rounded-md px-3 py-2 text-xs text-white focus:outline-none focus:border-[#a78bfa]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 bg-[#6d28d9] hover:bg-[#5b21b6] text-white py-2.5 rounded-md text-xs font-semibold transition"
                  >
                    Submit Application
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}