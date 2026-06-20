"use client";

import { useMemo, useState } from "react";

type Mode = "exclusive" | "inclusive";

const SLABS = [5, 12, 18, 28] as const;

function formatINR(value: number): string {
  if (!Number.isFinite(value)) return "0.00";
  return value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export default function GstCalculator() {
  const [amountInput, setAmountInput] = useState("1000");
  const [rate, setRate] = useState<number>(18);
  const [customRate, setCustomRate] = useState("");
  const [mode, setMode] = useState<Mode>("exclusive");
  const [stamped, setStamped] = useState(false);

  const effectiveRate = customRate.trim() !== "" ? Number(customRate) : rate;

  const amount = Number(amountInput);
  const validAmount = Number.isFinite(amount) && amount >= 0;
  const validRate =
    Number.isFinite(effectiveRate) && effectiveRate >= 0 && effectiveRate <= 100;

  const result = useMemo(() => {
    if (!validAmount || !validRate) return null;

    let base: number;
    let gstAmount: number;
    let total: number;

    if (mode === "exclusive") {
      base = amount;
      gstAmount = (amount * effectiveRate) / 100;
      total = base + gstAmount;
    } else {
      total = amount;
      base = (amount * 100) / (100 + effectiveRate);
      gstAmount = total - base;
    }

    return {
      base,
      gstAmount,
      total,
      cgst: gstAmount / 2,
      sgst: gstAmount / 2,
    };
  }, [amount, effectiveRate, mode, validAmount, validRate]);

  function handleCalculate() {
    if (result) {
      setStamped(false);
      requestAnimationFrame(() => requestAnimationFrame(() => setStamped(true)));
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Receipt card */}
      <div className="bg-[var(--color-paper)] text-[var(--color-ink)] rounded-sm shadow-2xl relative overflow-hidden">
        {/* perforated top edge */}
        <div
          className="h-3 w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle, var(--color-ink) 3px, transparent 3px)",
            backgroundSize: "16px 16px",
            backgroundPosition: "8px -6px",
          }}
        />

        <div className="px-6 sm:px-8 py-8">
          <div className="text-center mb-6 border-b border-dashed border-[var(--color-slate)] pb-5">
            <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-[var(--color-slate)]">
              Tax Invoice Worksheet
            </p>
            <h1 className="font-[family-name:var(--font-display)] font-semibold text-3xl mt-1">
              GST Calculator
            </h1>
          </div>

          {/* Mode toggle */}
          <div className="flex rounded-sm overflow-hidden border border-[var(--color-ink)] mb-5 text-sm font-mono">
            <button
              type="button"
              onClick={() => setMode("exclusive")}
              className={`flex-1 py-2 transition-colors ${
                mode === "exclusive"
                  ? "bg-[var(--color-ink)] text-[var(--color-paper)]"
                  : "bg-transparent hover:bg-[var(--color-paper-dim)]"
              }`}
            >
              Add GST
            </button>
            <button
              type="button"
              onClick={() => setMode("inclusive")}
              className={`flex-1 py-2 transition-colors border-l border-[var(--color-ink)] ${
                mode === "inclusive"
                  ? "bg-[var(--color-ink)] text-[var(--color-paper)]"
                  : "bg-transparent hover:bg-[var(--color-paper-dim)]"
              }`}
            >
              Remove GST
            </button>
          </div>

          {/* Amount input */}
          <label className="block mb-4">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-slate)]">
              {mode === "exclusive" ? "Amount before GST (₹)" : "Total amount, GST included (₹)"}
            </span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              className="mt-1.5 w-full bg-transparent border-b-2 border-[var(--color-ink)] font-mono text-2xl py-1 outline-none focus:border-[var(--color-stamp)] transition-colors"
              placeholder="0.00"
            />
            {!validAmount && amountInput !== "" && (
              <span className="text-[var(--color-stamp)] text-xs font-mono mt-1 block">
                Enter a valid, non-negative amount.
              </span>
            )}
          </label>

          {/* Rate selector */}
          <div className="mb-6">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-slate)]">
              GST Rate
            </span>
            <div className="grid grid-cols-4 gap-2 mt-1.5">
              {SLABS.map((slab) => (
                <button
                  key={slab}
                  type="button"
                  onClick={() => {
                    setRate(slab);
                    setCustomRate("");
                  }}
                  className={`py-2 text-sm font-mono rounded-sm border transition-colors ${
                    customRate.trim() === "" && rate === slab
                      ? "bg-[var(--color-gold)] border-[var(--color-gold)] text-[var(--color-ink)] font-semibold"
                      : "border-[var(--color-slate)] hover:border-[var(--color-ink)]"
                  }`}
                >
                  {slab}%
                </button>
              ))}
            </div>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              max="100"
              step="0.01"
              value={customRate}
              onChange={(e) => setCustomRate(e.target.value)}
              placeholder="Custom rate (%)"
              className="mt-2 w-full bg-transparent border border-[var(--color-slate)] rounded-sm font-mono text-sm py-2 px-2.5 outline-none focus:border-[var(--color-stamp)] transition-colors placeholder:text-[var(--color-slate)]"
            />
            {!validRate && (
              <span className="text-[var(--color-stamp)] text-xs font-mono mt-1 block">
                Rate must be between 0 and 100.
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleCalculate}
            disabled={!result}
            className="w-full py-3 bg-[var(--color-ink)] text-[var(--color-paper)] font-mono text-sm uppercase tracking-wider rounded-sm hover:bg-[var(--color-ink-soft)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Calculate
          </button>

          {/* Result breakdown */}
          {result && (
            <div className="mt-6 pt-5 border-t border-dashed border-[var(--color-slate)] relative">
              <dl className="space-y-2 font-mono text-sm">
                <div className="flex justify-between">
                  <dt className="text-[var(--color-slate)]">Taxable amount</dt>
                  <dd>₹{formatINR(result.base)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--color-slate)]">CGST ({(effectiveRate / 2).toFixed(2)}%)</dt>
                  <dd>₹{formatINR(result.cgst)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--color-slate)]">SGST ({(effectiveRate / 2).toFixed(2)}%)</dt>
                  <dd>₹{formatINR(result.sgst)}</dd>
                </div>
                <div className="flex justify-between text-[var(--color-stamp)] font-semibold">
                  <dt>Total GST</dt>
                  <dd>₹{formatINR(result.gstAmount)}</dd>
                </div>
                <div className="flex justify-between pt-2 border-t border-[var(--color-ink)] text-base font-semibold">
                  <dt>Total payable</dt>
                  <dd>₹{formatINR(result.total)}</dd>
                </div>
              </dl>

              {/* Stamp signature element */}
              <div
                className={`absolute -right-2 top-2 select-none pointer-events-none transition-all duration-500 ease-out ${
                  stamped
                    ? "opacity-100 scale-100 rotate-[-9deg]"
                    : "opacity-0 scale-150 rotate-[-9deg]"
                }`}
              >
                <div className="border-[3px] border-[var(--color-stamp)] text-[var(--color-stamp)] rounded-sm px-3 py-1 font-mono text-[10px] uppercase tracking-widest font-bold">
                  ✓ GST Calculated
                </div>
              </div>
            </div>
          )}
        </div>

        {/* perforated bottom edge */}
        <div
          className="h-3 w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle, var(--color-ink) 3px, transparent 3px)",
            backgroundSize: "16px 16px",
            backgroundPosition: "8px 6px",
          }}
        />
      </div>
    </div>
  );
}
