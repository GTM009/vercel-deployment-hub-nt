"use client";

import React from "react";
import { useState, useCallback } from "react";
import { Check, Delete } from "lucide-react";

type Operation = "+" | "-" | "\u00D7" | "\u00F7" | null;

const examples = [
  { title: "New Release Movie", original: 5.99 },
  { title: "Latest TV Episode", original: 3.99 },
  { title: "Premium 4K Movie", original: 19.99 },
];

const MIN_PRICE = 0;
const MAX_PRICE = 50;
const STEP = 0.5;

export function SavingsSection() {
  const [price, setPrice] = useState(14.99);
  const [calcOpen, setCalcOpen] = useState(false);

  const handleSlider = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPrice(Number.parseFloat(e.target.value));
  }, []);

  const handleInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number.parseFloat(e.target.value);
    if (!Number.isNaN(val) && val >= 0) {
      setPrice(val);
    } else if (e.target.value === "") {
      setPrice(0);
    }
  }, []);

  const sliderPercent = ((price - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * 100;

  return (
    <section id="savings" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Your Savings
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Drag the slider or type a price to see how much you save on every rental.
          </p>
        </div>

        {/* Price slider + input area */}
        <div className="mx-auto mb-12 max-w-lg">
          <div className="rounded-2xl border border-primary/20 bg-card p-6 glow-gold">
            {/* Price display */}
            <div className="mb-6 flex items-center justify-between">
              <label htmlFor="price-input" className="text-sm font-medium text-muted-foreground">
                Rental Price
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">$</span>
                <input
                  id="price-input"
                  type="number"
                  min={MIN_PRICE}
                  max={MAX_PRICE}
                  step={STEP}
                  value={price === 0 ? "" : price}
                  onChange={handleInput}
                  className="w-28 rounded-xl border border-border bg-secondary py-2 pl-7 pr-3 text-right font-heading text-lg font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
            </div>

            {/* Slider */}
            <div className="mb-2">
              <input
                type="range"
                min={MIN_PRICE}
                max={MAX_PRICE}
                step={STEP}
                value={price}
                onChange={handleSlider}
                className="slider-gold w-full"
                aria-label="Rental price slider"
              />
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-muted-foreground">${MIN_PRICE}</span>
                <span className="text-xs text-muted-foreground">${MAX_PRICE}</span>
              </div>
            </div>

            {/* Savings bars */}
            {price > 0 && (
              <div className="mt-6">
                <SavingsBar label="At 70%" percent={70} original={price} />
                <SavingsBar label="At 80%" percent={80} original={price} />
                <div className="mt-4 flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span className="text-sm text-muted-foreground">
                    You save ${(price * 0.3).toFixed(2)} &ndash; ${(price * 0.2).toFixed(2)} per rental
                  </span>
                </div>
              </div>
            )}

            {/* Calculator toggle */}
            <button
              type="button"
              onClick={() => setCalcOpen((prev) => !prev)}
              className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all active:scale-95 ${
                calcOpen
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-border bg-secondary text-muted-foreground hover:border-primary/30 hover:text-primary"
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>
              {calcOpen ? "Hide Calculator" : "Open Calculator"}
            </button>
          </div>
        </div>

        {/* Inline calculator */}
        {calcOpen && (
          <div className="mx-auto mb-12 flex justify-center">
            <InlineCalculator onResult={(val) => setPrice(Number.parseFloat(val))} />
          </div>
        )}

        {/* Example cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {examples.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30"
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

/* -- Savings Bar -- */
function SavingsBar({ label, percent, original }: { label: string; percent: number; original: number }) {
  const discounted = original * (percent / 100);
  return (
    <div className="mb-3">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-sm font-medium text-primary">{label}</span>
        <span className="font-heading text-lg font-bold text-primary">${discounted.toFixed(2)}</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-gradient-gold transition-all duration-700"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

/* -- Inline Calculator -- */
function InlineCalculator({ onResult }: { onResult: (val: string) => void }) {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<Operation>(null);
  const [resetNext, setResetNext] = useState(false);

  function handleNumber(num: string) {
    if (resetNext) { setDisplay(num); setResetNext(false); }
    else { setDisplay((prev) => (prev === "0" ? num : prev + num)); }
  }

  function handleDecimal() {
    if (resetNext) { setDisplay("0."); setResetNext(false); return; }
    if (!display.includes(".")) setDisplay((prev) => prev + ".");
  }

  function handleOp(op: Operation) {
    const current = Number.parseFloat(display);
    if (previousValue !== null && operation && !resetNext) {
      const result = calculate(previousValue, current, operation);
      setDisplay(formatResult(result));
      setPreviousValue(result);
    } else { setPreviousValue(current); }
    setOperation(op);
    setResetNext(true);
  }

  function handleEquals() {
    if (previousValue === null || !operation) return;
    const current = Number.parseFloat(display);
    const result = calculate(previousValue, current, operation);
    setDisplay(formatResult(result));
    setPreviousValue(null);
    setOperation(null);
    setResetNext(true);
  }

  function handleClear() { setDisplay("0"); setPreviousValue(null); setOperation(null); setResetNext(false); }
  function handleBackspace() { if (resetNext) return; setDisplay((prev) => (prev.length > 1 ? prev.slice(0, -1) : "0")); }
  function handlePercent() { setDisplay(formatResult(Number.parseFloat(display) / 100)); setResetNext(true); }
  function handleToggleSign() { setDisplay(formatResult(-Number.parseFloat(display))); }

  function handleUseResult() {
    const val = Number.parseFloat(display);
    if (!Number.isNaN(val) && val > 0) onResult(val.toFixed(2));
  }

  return (
    <div className="w-full max-w-sm rounded-3xl border border-border bg-card p-6 glow-gold">
      <div className="mb-4 rounded-2xl bg-background p-5">
        {previousValue !== null && operation && (
          <div className="mb-1 text-right text-sm text-muted-foreground">
            {formatResult(previousValue)} {operation}
          </div>
        )}
        <div className="overflow-x-auto whitespace-nowrap text-right font-heading text-4xl font-bold text-foreground">{display}</div>
      </div>
      <button type="button" onClick={handleUseResult} className="mb-4 w-full rounded-xl bg-gradient-gold py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98]">
        Use as Rental Price
      </button>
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

function CBtn({ children, onClick, v = "number", active = false }: { children: React.ReactNode; onClick: () => void; v?: "number" | "secondary" | "operation" | "equals"; active?: boolean }) {
  const base = "flex h-12 items-center justify-center rounded-xl text-base font-semibold transition-all active:scale-95";
  const styles = {
    number: "bg-secondary text-foreground hover:bg-secondary/80",
    secondary: "bg-muted text-muted-foreground hover:bg-muted/80",
    operation: active ? "bg-primary text-primary-foreground" : "bg-primary/15 text-primary hover:bg-primary/25",
    equals: "bg-gradient-gold text-primary-foreground hover:opacity-90",
  };
  return <button type="button" onClick={onClick} className={`${base} ${styles[v]}`}>{children}</button>;
}

function calculate(a: number, b: number, op: Operation): number {
  switch (op) { case "+": return a + b; case "-": return a - b; case "\u00D7": return a * b; case "\u00F7": return b !== 0 ? a / b : 0; default: return b; }
}

function formatResult(num: number): string {
  if (Number.isNaN(num) || !Number.isFinite(num)) return "Error";
  const str = num.toString();
  if (str.length > 12) return Number.parseFloat(num.toPrecision(10)).toString();
  return str;
}
