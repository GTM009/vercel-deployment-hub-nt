"use client";

import React from "react";
import { useState } from "react";
import { Check, CalculatorIcon, Delete } from "lucide-react";

type Operation = "+" | "-" | "\u00D7" | "\u00F7" | null;

const examples = [
  {
    title: "New Release Movie",
    original: 5.99,
  },
  {
    title: "Latest TV Episode",
    original: 3.99,
  },
  {
    title: "Premium 4K Movie",
    original: 19.99,
  },
];

const CalcIcon = CalculatorIcon; // Declare the variable before using it

export function SavingsSection() {
  const [customPrice, setCustomPrice] = useState("");
  const [calcOpen, setCalcOpen] = useState(false);

  const customValue = Number.parseFloat(customPrice);
  const hasCustom = !Number.isNaN(customValue) && customValue > 0;

  return (
    <section id="savings" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Your Savings
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            See how much you save on every rental. Enter a custom price or check our examples below.
          </p>
        </div>

        {/* Custom price input + calculator toggle */}
        <div className="mx-auto mb-12 max-w-md">
          <label htmlFor="custom-price" className="mb-2 block text-sm font-medium text-muted-foreground">
            Enter any rental price to see your savings
          </label>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">$</span>
              <input
                id="custom-price"
                type="number"
                min="0"
                step="0.01"
                placeholder="e.g. 14.99"
                value={customPrice}
                onChange={(e) => setCustomPrice(e.target.value)}
                className="w-full rounded-xl border border-border bg-secondary py-3 pl-8 pr-4 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <button
              type="button"
              onClick={() => setCalcOpen((prev) => !prev)}
              className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-all active:scale-95 ${
                calcOpen
                  ? "border-primary bg-primary/15 text-primary glow-gold-strong"
                  : "border-border bg-secondary text-muted-foreground hover:border-primary/30 hover:text-primary"
              }`}
              aria-label="Toggle calculator"
            >
              <CalcIcon className="h-5 w-5" />
              <span className="hidden sm:inline">Calculator</span>
            </button>
          </div>

          {/* Custom price savings bars */}
          {hasCustom && (
            <div className="mt-6 rounded-2xl border border-primary/20 bg-card p-6 glow-gold">
              <h3 className="mb-1 font-heading text-lg font-semibold text-foreground">
                ${customValue.toFixed(2)} Rental
              </h3>
              <p className="mb-4 text-sm text-muted-foreground">Here is what you would pay with us</p>
              <SavingsBar label="At 70%" percent={70} original={customValue} />
              <SavingsBar label="At 80%" percent={80} original={customValue} />
              <div className="mt-4 flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">
                  You save ${(customValue - customValue * 0.7).toFixed(2)} &ndash; ${(customValue - customValue * 0.8).toFixed(2)} per rental
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Inline calculator */}
        {calcOpen && (
          <div className="mx-auto mb-12 flex justify-center">
            <InlineCalculator onResult={(val) => setCustomPrice(val)} />
          </div>
        )}

        {/* Example cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {examples.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:glow-gold"
            >
              <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
                {item.title}
              </h3>

              <div className="mb-4">
                <span className="text-sm text-muted-foreground">Original Price</span>
                <p className="text-2xl font-bold text-foreground line-through decoration-destructive">
                  ${item.original.toFixed(2)}
                </p>
              </div>

              <SavingsBar label="At 70%" percent={70} original={item.original} />
              <SavingsBar label="At 80%" percent={80} original={item.original} />

              <div className="mt-4 flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">You save up to 30%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Savings Bar ── */

function SavingsBar({
  label,
  percent,
  original,
}: {
  label: string;
  percent: number;
  original: number;
}) {
  const discounted = original * (percent / 100);
  const widthPercent = percent; // bar fills to that %

  return (
    <div className="mb-3">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-sm font-medium text-primary">{label}</span>
        <span className="font-heading text-lg font-bold text-primary">
          ${discounted.toFixed(2)}
        </span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-gradient-gold transition-all duration-700"
          style={{ width: `${widthPercent}%` }}
        />
      </div>
    </div>
  );
}

/* ── Inline Calculator ── */

function InlineCalculator({ onResult }: { onResult: (val: string) => void }) {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<Operation>(null);
  const [resetNext, setResetNext] = useState(false);

  function handleNumber(num: string) {
    if (resetNext) {
      setDisplay(num);
      setResetNext(false);
    } else {
      setDisplay((prev) => (prev === "0" ? num : prev + num));
    }
  }

  function handleDecimal() {
    if (resetNext) {
      setDisplay("0.");
      setResetNext(false);
      return;
    }
    if (!display.includes(".")) {
      setDisplay((prev) => prev + ".");
    }
  }

  function handleOp(op: Operation) {
    const current = Number.parseFloat(display);
    if (previousValue !== null && operation && !resetNext) {
      const result = calculate(previousValue, current, operation);
      setDisplay(formatResult(result));
      setPreviousValue(result);
    } else {
      setPreviousValue(current);
    }
    setOperation(op);
    setResetNext(true);
  }

  function handleEquals() {
    if (previousValue === null || !operation) return;
    const current = Number.parseFloat(display);
    const result = calculate(previousValue, current, operation);
    const formatted = formatResult(result);
    setDisplay(formatted);
    setPreviousValue(null);
    setOperation(null);
    setResetNext(true);
  }

  function handleClear() {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setResetNext(false);
  }

  function handleBackspace() {
    if (resetNext) return;
    setDisplay((prev) => (prev.length > 1 ? prev.slice(0, -1) : "0"));
  }

  function handlePercent() {
    const current = Number.parseFloat(display);
    setDisplay(formatResult(current / 100));
    setResetNext(true);
  }

  function handleToggleSign() {
    const current = Number.parseFloat(display);
    setDisplay(formatResult(-current));
  }

  function handleUseResult() {
    const val = Number.parseFloat(display);
    if (!Number.isNaN(val) && val > 0) {
      onResult(val.toFixed(2));
    }
  }

  return (
    <div className="w-full max-w-sm rounded-3xl border border-border bg-card p-6 glow-gold">
      {/* Display */}
      <div className="mb-4 rounded-2xl bg-background p-5">
        {previousValue !== null && operation && (
          <div className="mb-1 text-right text-sm text-muted-foreground">
            {formatResult(previousValue)} {operation}
          </div>
        )}
        <div className="overflow-x-auto whitespace-nowrap text-right font-heading text-4xl font-bold text-foreground">
          {display}
        </div>
      </div>

      {/* Use result button */}
      <button
        type="button"
        onClick={handleUseResult}
        className="mb-4 w-full rounded-xl bg-gradient-gold py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98]"
      >
        Use as Rental Price
      </button>

      {/* Button grid */}
      <div className="grid grid-cols-4 gap-2.5">
        <CBtn onClick={handleClear} v="secondary">AC</CBtn>
        <CBtn onClick={handleToggleSign} v="secondary">+/-</CBtn>
        <CBtn onClick={handlePercent} v="secondary">%</CBtn>
        <CBtn onClick={() => handleOp("\u00F7")} v="operation" active={operation === "\u00F7" && resetNext}>{"\u00F7"}</CBtn>

        <CBtn onClick={() => handleNumber("7")}>7</CBtn>
        <CBtn onClick={() => handleNumber("8")}>8</CBtn>
        <CBtn onClick={() => handleNumber("9")}>9</CBtn>
        <CBtn onClick={() => handleOp("\u00D7")} v="operation" active={operation === "\u00D7" && resetNext}>{"\u00D7"}</CBtn>

        <CBtn onClick={() => handleNumber("4")}>4</CBtn>
        <CBtn onClick={() => handleNumber("5")}>5</CBtn>
        <CBtn onClick={() => handleNumber("6")}>6</CBtn>
        <CBtn onClick={() => handleOp("-")} v="operation" active={operation === "-" && resetNext}>-</CBtn>

        <CBtn onClick={() => handleNumber("1")}>1</CBtn>
        <CBtn onClick={() => handleNumber("2")}>2</CBtn>
        <CBtn onClick={() => handleNumber("3")}>3</CBtn>
        <CBtn onClick={() => handleOp("+")} v="operation" active={operation === "+" && resetNext}>+</CBtn>

        <CBtn onClick={() => handleNumber("0")}>0</CBtn>
        <CBtn onClick={handleDecimal}>.</CBtn>
        <CBtn onClick={handleBackspace} v="secondary"><Delete className="mx-auto h-4 w-4" /></CBtn>
        <CBtn onClick={handleEquals} v="equals">=</CBtn>
      </div>
    </div>
  );
}

/* ── Calculator Button ── */

function CBtn({
  children,
  onClick,
  v = "number",
  active = false,
}: {
  children: React.ReactNode;
  onClick: () => void;
  v?: "number" | "secondary" | "operation" | "equals";
  active?: boolean;
}) {
  const base = "flex h-12 items-center justify-center rounded-xl text-base font-semibold transition-all active:scale-95";
  const styles = {
    number: "bg-secondary text-foreground hover:bg-secondary/80",
    secondary: "bg-muted text-muted-foreground hover:bg-muted/80",
    operation: active
      ? "bg-primary text-primary-foreground glow-gold-strong"
      : "bg-primary/15 text-primary hover:bg-primary/25",
    equals: "bg-gradient-gold text-primary-foreground hover:opacity-90 glow-gold-strong",
  };

  return (
    <button type="button" onClick={onClick} className={`${base} ${styles[v]}`}>
      {children}
    </button>
  );
}

/* ── Helpers ── */

function calculate(a: number, b: number, op: Operation): number {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "\u00D7": return a * b;
    case "\u00F7": return b !== 0 ? a / b : 0;
    default: return b;
  }
}

function formatResult(num: number): string {
  if (Number.isNaN(num) || !Number.isFinite(num)) return "Error";
  const str = num.toString();
  if (str.length > 12) return Number.parseFloat(num.toPrecision(10)).toString();
  return str;
}
