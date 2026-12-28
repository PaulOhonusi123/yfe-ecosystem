"use client";

import Link from "next/link";
import { useState } from "react";

const CATEGORIES = ["All", "Microcontrollers", "Sensors", "Power", "Prototyping"];

const PRODUCTS = [
  {
    sku: "YFE-MCU-ESP32S3",
    name: "ESP32-S3 DevKitC-1 (Dual-Core Wi-Fi/BLE)",
    category: "Microcontrollers",
    price: 14500,
    stock: "In Stock",
    spec: "240 MHz · 8MB PSRAM · USB-C",
  },
  {
    sku: "YFE-MCU-STM32F4",
    name: "STM32F407 Discovery Board",
    category: "Microcontrollers",
    price: 38000,
    stock: "In Stock",
    spec: "ARM Cortex-M4 · 168 MHz · Industrial",
  },
  {
    sku: "YFE-SEN-BME680",
    name: "BME680 Environmental Sensor Module",
    category: "Sensors",
    price: 18500,
    stock: "In Stock",
    spec: "Temp · Humidity · Pressure · Gas",
  },
  {
    sku: "YFE-SEN-VL53L0X",
    name: "VL53L0X Laser Time-of-Flight Ranging",
    category: "Sensors",
    price: 9200,
    stock: "Low Stock",
    spec: "Up to 2m · I2C Interface · 3.3V",
  },
  {
    sku: "YFE-PWR-LM2596",
    name: "LM2596 Adjustable DC-DC Buck Converter",
    category: "Power",
    price: 3500,
    stock: "In Stock",
    spec: "3A Output · 4–40V Input · Industrial",
  },
  {
    sku: "YFE-PWR-BMS3S",
    name: "3S 20A Li-Ion BMS Protection Board",
    category: "Power",
    price: 6800,
    stock: "In Stock",
    spec: "11.1V–12.6V · Cell Balancing",
  },
  {
    sku: "YFE-PRO-PCB2L",
    name: "Custom 2-Layer FR4 PCB Prototyping",
    category: "Prototyping",
    price: 25000,
    stock: "Made to Order",
    spec: "100×100mm · 5 pcs · HASL Lead-Free",
  },
  {
    sku: "YFE-PRO-LOGIC8",
    name: "8-Channel USB Logic Analyzer (24MHz)",
    category: "Prototyping",
    price: 16000,
    stock: "In Stock",
    spec: "SPI · I2C · UART · CAN Decoding",
  },
];

export default function StorePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [quoteList, setQuoteList] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", notes: "" });

  const filtered = PRODUCTS.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.sku.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  function toggleQuote(sku) {
    setQuoteList((prev) =>
      prev.includes(sku) ? prev.filter((id) => id !== sku) : [...prev, sku]
    );
  }

  const selectedItems = PRODUCTS.filter((p) => quoteList.includes(p.sku));
  const quoteTotal = selectedItems.reduce((sum, item) => sum + item.price, 0);

  function handleSubmitQuote(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleCloseModal() {
    setShowModal(false);
    if (submitted) {
      setSubmitted(false);
      setQuoteList([]);
      setForm({ name: "", email: "", phone: "", notes: "" });
    }
  }

  return (
    <div className="min-h-screen bg-[#050507] text-white flex flex-col relative overflow-x-hidden">
      {/* Ambient Background Glow + Subtle Grid */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,214,214,0.08),transparent_38%),radial-gradient(circle_at_bottom_left,rgba(109,40,217,0.09),transparent_40%)]" />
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
            <span className="font-mono text-xs text-[#06d6d6] uppercase tracking-wider">
              Component Store
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/academy"
              className="hidden sm:inline font-mono text-xs text-white/55 hover:text-white transition"
            >
              Academy
            </Link>
            <Link
              href="/login"
              className="px-4 py-2 rounded-md bg-white text-black text-xs font-semibold hover:bg-white/90 transition"
            >
              Staff Login
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-10 space-y-8 z-10">
        {/* Hero Banner */}
        <section className="rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-7 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#06d6d6] via-[#2563eb] to-[#6d28d9]" />
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#06d6d6]">
                ENGINE 01 · COMMERCIAL HARDWARE
              </p>
              <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">
                Component Catalog &amp; Sourcing
              </h1>
              <p className="mt-2 text-sm text-white/60 max-w-xl">
                Industrial-grade embedded parts, sensors, power modules, and PCB
                prototyping. Add items to build a quick Bill of Materials quote.
              </p>
            </div>
            <div className="font-mono text-xs px-3 py-1.5 rounded border border-white/10 bg-black/60 text-white/60">
              {PRODUCTS.length} Active SKUs · Lagos Dispatch
            </div>
          </div>
        </section>

        {/* Filters + Search */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-md font-mono text-xs border transition ${
                  activeCategory === cat
                    ? "bg-[#06d6d6]/15 border-[#06d6d6]/50 text-[#06d6d6]"
                    : "bg-[#0a0a0d] border-white/10 text-white/55 hover:text-white hover:border-white/25"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search SKU or component..."
            className="w-full md:w-72 bg-[#0a0a0d] border border-white/15 rounded-md px-3.5 py-2 text-xs font-mono text-white placeholder:text-white/35 focus:outline-none focus:border-[#06d6d6]"
          />
        </section>

        {/* Product Grid */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const added = quoteList.includes(item.sku);
            return (
              <div
                key={item.sku}
                className={`rounded-xl border p-5 flex flex-col justify-between transition ${
                  added
                    ? "border-[#06d6d6]/60 bg-[#06d6d6]/[0.05]"
                    : "border-white/10 bg-[#0a0a0d] hover:border-white/25"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] text-white/45">
                      {item.sku}
                    </span>
                    <span
                      className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
                        item.stock === "In Stock"
                          ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/30"
                          : item.stock === "Low Stock"
                          ? "text-amber-400 bg-amber-500/10 border-amber-500/30"
                          : "text-[#a78bfa] bg-[#6d28d9]/15 border-[#6d28d9]/30"
                      }`}
                    >
                      {item.stock}
                    </span>
                  </div>

                  <h2 className="text-sm font-semibold leading-snug">
                    {item.name}
                  </h2>
                  <p className="mt-1.5 font-mono text-[11px] text-white/45">
                    {item.spec}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="font-mono text-base font-semibold text-white">
                    ₦{item.price.toLocaleString("en-NG")}
                  </span>
                  <button
                    onClick={() => toggleQuote(item.sku)}
                    className={`px-3 py-1.5 rounded text-xs font-mono transition ${
                      added
                        ? "bg-[#06d6d6] text-black font-semibold"
                        : "border border-white/20 text-white/80 hover:border-[#06d6d6] hover:text-[#06d6d6]"
                    }`}
                  >
                    {added ? "✓ Added" : "+ Add to Quote"}
                  </button>
                </div>
              </div>
            );
          })}
        </section>

        {/* Quote Summary Bar */}
        {quoteList.length > 0 && (
          <section className="sticky bottom-4 rounded-xl border border-[#06d6d6]/40 bg-black/90 backdrop-blur-md p-4 flex flex-wrap items-center justify-between gap-4 shadow-2xl">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs px-2.5 py-1 rounded bg-[#06d6d6]/15 text-[#06d6d6]">
                {quoteList.length}{" "}
                {quoteList.length === 1 ? "ITEM" : "ITEMS"}
              </span>
              <span className="font-mono text-sm text-white">
                Estimated BOM:{" "}
                <strong className="text-[#06d6d6]">
                  ₦{quoteTotal.toLocaleString("en-NG")}
                </strong>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuoteList([])}
                className="text-xs font-mono text-white/50 hover:text-white transition"
              >
                Clear
              </button>
              <button
                onClick={() => setShowModal(true)}
                className="px-4 py-2 rounded-md bg-[#6d28d9] hover:bg-[#5b21b6] text-white text-xs font-semibold transition"
              >
                Submit Quote Request →
              </button>
            </div>
          </section>
        )}
      </main>

      {/* Quote Request Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-xl border border-white/15 bg-[#0a0a0d] p-6 relative">
            <button
              onClick={handleCloseModal}
              className="absolute right-4 top-4 text-xs font-mono text-white/45 hover:text-white"
            >
              ✕ Close
            </button>

            {submitted ? (
              <div className="py-6 text-center space-y-3">
                <div className="mx-auto h-10 w-10 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  ✓
                </div>
                <h2 className="text-lg font-semibold">Quote Request Received</h2>
                <p className="text-xs text-white/60 max-w-sm mx-auto leading-relaxed">
                  Thanks, <span className="text-white">{form.name}</span>. Your
                  BOM of{" "}
                  <span className="font-mono text-[#06d6d6]">
                    {selectedItems.length} item(s) · ₦
                    {quoteTotal.toLocaleString("en-NG")}
                  </span>{" "}
                  has been logged. Our sourcing team will reach out to{" "}
                  <span className="text-white">{form.email}</span>.
                </p>
                <button
                  onClick={handleCloseModal}
                  className="mt-4 px-5 py-2 rounded-md bg-white text-black text-xs font-semibold hover:bg-white/90 transition"
                >
                  Back to Store
                </button>
              </div>
            ) : (
              <>
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#06d6d6]">
                  BOM Quote Request
                </p>
                <h2 className="mt-1 text-xl font-semibold">
                  Submit Your Hardware List
                </h2>

                <div className="mt-4 max-h-32 overflow-y-auto rounded-lg border border-white/10 bg-black/50 p-3 space-y-1.5 text-xs font-mono">
                  {selectedItems.map((item) => (
                    <div
                      key={item.sku}
                      className="flex items-center justify-between gap-2 text-white/75"
                    >
                      <span className="truncate">{item.name}</span>
                      <span className="shrink-0 text-[#06d6d6]">
                        ₦{item.price.toLocaleString("en-NG")}
                      </span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between font-semibold text-white">
                    <span>Estimated Total</span>
                    <span>₦{quoteTotal.toLocaleString("en-NG")}</span>
                  </div>
                </div>

                <form onSubmit={handleSubmitQuote} className="mt-5 space-y-3">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-white/50 mb-1">
                      Full Name / Company
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="e.g., Adewale Tech Ltd"
                      className="w-full bg-black border border-white/15 rounded-md px-3 py-2 text-xs text-white focus:outline-none focus:border-[#06d6d6]"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-white/50 mb-1">
                        Email
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@company.com"
                        className="w-full bg-black border border-white/15 rounded-md px-3 py-2 text-xs text-white focus:outline-none focus:border-[#06d6d6]"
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
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="+234 ..."
                        className="w-full bg-black border border-white/15 rounded-md px-3 py-2 text-xs text-white focus:outline-none focus:border-[#06d6d6]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-white/50 mb-1">
                      Quantities / Notes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={form.notes}
                      onChange={(e) =>
                        setForm({ ...form, notes: e.target.value })
                      }
                      placeholder="e.g., Need 10x ESP32-S3 boards delivered in Lagos"
                      className="w-full bg-black border border-white/15 rounded-md px-3 py-2 text-xs text-white focus:outline-none focus:border-[#06d6d6]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 bg-[#6d28d9] hover:bg-[#5b21b6] text-white py-2.5 rounded-md text-xs font-semibold transition"
                  >
                    Confirm Quote Request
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