"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function HRQuarantinePage() {
  const router = useRouter();
  const [profile, setProfile] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showSensitive, setShowSensitive] = useState(false);

  useEffect(() => {
    async function loadHRModule() {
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
        router.replace("/login");
        return;
      }

      const allowed =
        staffProfile.tier === "T1" || staffProfile.tier === "T2A";

      if (!allowed) {
        router.replace("/dashboard");
        return;
      }

      setProfile(staffProfile);

      const { data: hrData, error: hrError } = await supabase
        .from("hr_confidential")
        .select("id, profile_id, nin_number, bank_name, bank_account_number, monthly_salary, updated_at");

      if (hrError) {
        setError(hrError.message);
      } else {
        setRecords(hrData || []);
      }

      setLoading(false);
    }

    loadHRModule();
  }, [router]);

  function maskValue(val) {
    if (!val) return "—";
    if (showSensitive) return val;
    const str = String(val);
    if (str.length <= 4) return "••••";
    return "••••••" + str.slice(-4);
  }

  function formatSalary(amount) {
    if (amount === null || amount === undefined) return "—";
    if (!showSensitive) return "₦ •••••••";
    return `₦${Number(amount).toLocaleString("en-NG")}`;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050507] text-white flex flex-col items-center justify-center gap-3">
        <div className="h-8 w-8 rounded-full border-2 border-white/15 border-t-[#a78bfa] animate-spin" />
        <p className="font-mono text-xs tracking-widest uppercase text-white/50">
          Verifying T1 / T2-A clearance...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050507] text-white flex flex-col relative overflow-x-hidden">
      {/* Ambient Background Glow + Grid */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(109,40,217,0.12),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(6,214,214,0.06),transparent_40%)]" />
      <div className="pointer-events-none fixed inset-0 opacity-[0.035] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Top Bar */}
      <header className="h-16 border-b border-white/10 bg-black/70 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="text-xs font-mono text-white/60 hover:text-white transition"
          >
            ← Dashboard
          </Link>
          <span className="text-white/20">/</span>
          <span className="font-mono text-xs text-[#a78bfa] uppercase tracking-wider">
            HR Quarantine (T1 / T2-A)
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSensitive((prev) => !prev)}
            className="font-mono text-[11px] px-3 py-1.5 rounded border border-[#a78bfa]/40 bg-[#6d28d9]/15 text-[#a78bfa] hover:bg-[#6d28d9]/25 transition"
          >
            {showSensitive ? "Mask Sensitive Data" : "Reveal Sensitive Data"}
          </button>
          <span className="hidden sm:inline font-mono text-xs text-white/50">
            {profile?.personnel_id}
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-10 space-y-8 z-10">
        {/* Header Banner */}
        <section className="rounded-xl border border-[#6d28d9]/40 bg-gradient-to-br from-[#6d28d9]/15 to-[#0a0a0d] p-7 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#6d28d9] via-[#a78bfa] to-[#06d6d6]" />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#a78bfa]">
                01_MANAGEMENT_&_GOVERNANCE · RESTRICTED
              </p>
              <h1 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
                Quarantined HR &amp; Payroll Vault
              </h1>
              <p className="mt-2 text-sm text-white/60 max-w-2xl">
                Protected by PostgreSQL Row-Level Security. Only verified{" "}
                <span className="font-mono text-white">T1</span> and{" "}
                <span className="font-mono text-white">T2A</span> accounts can
                query or update records in{" "}
                <span className="font-mono text-[#a78bfa]">
                  public.hr_confidential
                </span>
                .
              </p>
            </div>
            <div className="font-mono text-xs px-3 py-1.5 rounded border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
              RLS ENFORCED · {profile?.tier}
            </div>
          </div>
        </section>

        {/* Error Box */}
        {error && (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-mono text-red-400">
            Database query error: {error}
          </div>
        )}

        {/* Confidential Records Table */}
        <section className="rounded-xl border border-white/10 bg-[#0a0a0d] overflow-hidden">
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
            <p className="font-mono text-xs uppercase tracking-widest text-white/50">
              Staff Dossiers &amp; Payroll Records
            </p>
            <span className="font-mono text-[11px] text-white/40">
              {records.length} {records.length === 1 ? "record" : "records"}
            </span>
          </div>

          {records.length === 0 ? (
            <div className="p-10 text-center space-y-2">
              <p className="text-sm font-medium text-white/80">
                No confidential HR records found yet.
              </p>
              <p className="text-xs text-white/45 max-w-md mx-auto">
                Your connection to <span className="font-mono">hr_confidential</span>{" "}
                is working. Once you insert staff dossiers into Supabase, they
                will appear securely here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/10 bg-white/[0.02] font-mono text-[10px] uppercase tracking-widest text-white/45">
                  <tr>
                    <th className="px-6 py-3.5">Profile UUID</th>
                    <th className="px-6 py-3.5">NIN Number</th>
                    <th className="px-6 py-3.5">Bank Name</th>
                    <th className="px-6 py-3.5">Account Number</th>
                    <th className="px-6 py-3.5">Monthly Salary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 font-mono text-xs">
                  {records.map((rec) => (
                    <tr
                      key={rec.id}
                      className="hover:bg-white/[0.03] transition"
                    >
                      <td className="px-6 py-4 text-white/60">
                        {rec.profile_id.slice(0, 8)}…
                      </td>
                      <td className="px-6 py-4 text-white">
                        {maskValue(rec.nin_number)}
                      </td>
                      <td className="px-6 py-4 text-white/80">
                        {rec.bank_name || "—"}
                      </td>
                      <td className="px-6 py-4 text-white">
                        {maskValue(rec.bank_account_number)}
                      </td>
                      <td className="px-6 py-4 text-[#06d6d6]">
                        {formatSalary(rec.monthly_salary)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}