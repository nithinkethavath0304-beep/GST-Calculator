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

  return (
    <div className="w-full max-w-md mx-auto glow">
      <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] overflow-hidden">
        {/* Header */}
        <div className="px-7 sm:px-8 pt-8 pb-6 border-b border-[var(--color-border)]">
          <div className="flex items-center gap-2 mb-2">
            <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[var(--color-text-dim)]">
              GST Calculator
            </p>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">
            Calculate tax in seconds
          </h1>
        </div>

        <div className="px-7 sm:px-8 py-7">
          {/* Mode toggle */}
          <div className="flex rounded-xl bg-[var(--color-bg-soft)] p-1 mb-6 text-sm font-medium border border-[var(--color-border)]">
            <button
              type="button"
              onClick={() => setMode("exclusive")}
              className={`flex-1 py-2.5 rounded-lg transition-all ${
                mode === "exclusive"
                  ? "bg-[var(--color-accent)] text-white shadow-sm"
                  : "text-[var(--color-text-dim)] hover:text-[var(--color-text)]"
              }`}
            >
              Add GST
            </button>
            <button
              type="button"
              onClick={() => setMode("inclusive")}
              className={`flex-1 py-2.5 rounded-lg transition-all ${
                mode === "inclusive"
                  ? "bg-[var(--color-accent)] text-white shadow-sm"
                  : "text-[var(--color-text-dim)] hover:text-[var(--color-text)]"
              }`}
            >
              Remove GST
            </button>
          </div>

          {/* Amount input */}
          <label className="block mb-5">
            <span className="text-xs font-medium text-[var(--color-text-dim)]">
              {mode === "exclusive"
                ? "Amount before GST"
                : "Total amount, GST included"}
            </span>
            <div className="mt-2 flex items-center gap-2 rounded-xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] px-4 py-3 focus-within:border-[var(--color-accent)] transition-colors">
              <span className="font-[family-name:var(--font-mono)] text-[var(--color-text-dim)] text-lg">
                ₹
              </span>
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                className="w-full bg-transparent font-[family-name:var(--font-mono)] text-2xl font-semibold outline-none placeholder:text-[var(--color-text-dim)]"
                placeholder="0.00"
              />
            </div>
            {!validAmount && amountInput !== "" && (
              <span className="text-red-400 text-xs mt-1.5 block">
                Enter a valid, non-negative amount.
              </span>
            )}
          </label>

          {/* Rate selector */}
          <div className="mb-2">
            <span className="text-xs font-medium text-[var(--color-text-dim)]">
              GST rate
            </span>
            <div className="grid grid-cols-4 gap-2 mt-2">
              {SLABS.map((slab) => (
                <button
                  key={slab}
                  type="button"
                  onClick={() => {
                    setRate(slab);
                    setCustomRate("");
                  }}
                  className={`py-2.5 text-sm font-semibold rounded-lg border transition-all ${
                    customRate.trim() === "" && rate === slab
                      ? "bg-[var(--color-accent)]/15 border-[var(--color-accent)] text-[var(--color-accent-soft)]"
                      : "border-[var(--color-border)] text-[var(--color-text-dim)] hover:border-[var(--color-text-dim)] hover:text-[var(--color-text)]"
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
              placeholder="Custom rate %"
              className="mt-2 w-full bg-[var(--color-bg-soft)] border border-[var(--color-border)] rounded-lg text-sm py-2.5 px-3.5 outline-none focus:border-[var(--color-accent)] transition-colors placeholder:text-[var(--color-text-dim)]"
            />
            {!validRate && (
              <span className="text-red-400 text-xs mt-1.5 block">
                Rate must be between 0 and 100.
              </span>
            )}
          </div>

          {/* Result */}
          {result && (
            <div className="mt-6 rounded-xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-5">
              <div className="flex items-baseline justify-between mb-4 pb-4 border-b border-[var(--color-border)]">
                <span className="text-sm text-[var(--color-text-dim)]">
                  Total payable
                </span>
                <span className="font-[family-name:var(--font-mono)] text-2xl font-bold text-[var(--color-success)]">
                  ₹{formatINR(result.total)}
                </span>
              </div>

              <dl className="space-y-2.5 text-sm font-[family-name:var(--font-mono)]">
                <div className="flex justify-between">
                  <dt className="text-[var(--color-text-dim)] font-sans">
                    Taxable amount
                  </dt>
                  <dd>₹{formatINR(result.base)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--color-text-dim)] font-sans">
                    CGST ({(effectiveRate / 2).toFixed(2)}%)
                  </dt>
                  <dd>₹{formatINR(result.cgst)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--color-text-dim)] font-sans">
                    SGST ({(effectiveRate / 2).toFixed(2)}%)
                  </dt>
                  <dd>₹{formatINR(result.sgst)}</dd>
                </div>
                <div className="flex justify-between text-[var(--color-accent-soft)] font-semibold pt-1">
                  <dt className="font-sans">Total GST</dt>
                  <dd>₹{formatINR(result.gstAmount)}</dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
