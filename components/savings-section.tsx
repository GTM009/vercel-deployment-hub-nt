"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import { Check, Delete, Search, X, ChevronDown } from "lucide-react";

/* ---- Currency data ---- */
const currencies: { code: string; symbol: string; name: string; flag: string }[] = [
  { code: "USD", symbol: "$", name: "US Dollar", flag: "\uD83C\uDDFA\uD83C\uDDF8" },
  { code: "EUR", symbol: "\u20AC", name: "Euro", flag: "\uD83C\uDDEA\uD83C\uDDFA" },
  { code: "GBP", symbol: "\u00A3", name: "British Pound", flag: "\uD83C\uDDEC\uD83C\uDDE7" },
  { code: "INR", symbol: "\u20B9", name: "Indian Rupee", flag: "\uD83C\uDDEE\uD83C\uDDF3" },
  { code: "JPY", symbol: "\u00A5", name: "Japanese Yen", flag: "\uD83C\uDDEF\uD83C\uDDF5" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar", flag: "\uD83C\uDDE6\uD83C\uDDFA" },
  { code: "CAD", symbol: "C$", name: "Canadian Dollar", flag: "\uD83C\uDDE8\uD83C\uDDE6" },
  { code: "BRL", symbol: "R$", name: "Brazilian Real", flag: "\uD83C\uDDE7\uD83C\uDDF7" },
  { code: "MXN", symbol: "Mex$", name: "Mexican Peso", flag: "\uD83C\uDDF2\uD83C\uDDFD" },
  { code: "SEK", symbol: "kr", name: "Swedish Krona", flag: "\uD83C\uDDF8\uD83C\uDDEA" },
  { code: "PLN", symbol: "z\u0142", name: "Polish Zloty", flag: "\uD83C\uDDF5\uD83C\uDDF1" },
  { code: "DKK", symbol: "kr", name: "Danish Krone", flag: "\uD83C\uDDE9\uD83C\uDDF0" },
  { code: "NZD", symbol: "NZ$", name: "New Zealand Dollar", flag: "\uD83C\uDDF3\uD83C\uDDFF" },
];

/* Approximate rates to USD (static fallback) */
const rateToUSD: Record<string, number> = {
  USD: 1, EUR: 1.08, GBP: 1.27, INR: 0.012, JPY: 0.0067,
  AUD: 0.65, CAD: 0.74, BRL: 0.20, MXN: 0.058, SEK: 0.096,
  PLN: 0.25, DKK: 0.15, NZD: 0.61,
};

function convertToUSD(amount: number, code: string) {
  return amount * (rateToUSD[code] ?? 1);
}
function convertFromUSD(amount: number, code: string) {
  return amount / (rateToUSD[code] ?? 1);
}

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
  const [currency, setCurrency] = useState(currencies[0]);
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);

  const handleSlider = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPrice(Number.parseFloat(e.target.value));
  }, []);

  const handleInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number.parseFloat(e.target.value);
    if (!Number.isNaN(val) && val >= 0) setPrice(val);
    else if (e.target.value === "") setPrice(0);
  }, []);

  const sliderPercent = ((price - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * 100;

  /* Convert display price from selected currency to USD for calculations */
  const priceInUSD = currency.code === "USD" ? price : convertToUSD(price, currency.code);

  function formatLocal(usdAmount: number) {
    if (currency.code === "USD") return `$${usdAmount.toFixed(2)}`;
    const local = convertFromUSD(usdAmount, currency.code);
    return `${currency.symbol}${local.toFixed(2)}`;
  }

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
          <div className="rounded-2xl border border-primary/20 bg-card p-6 transition-all duration-300 hover:glow-gold">
            {/* Currency selector button */}
            <div className="mb-4 flex items-center justify-between">
              <label htmlFor="price-input" className="text-sm font-medium text-muted-foreground">
                Rental Price
              </label>
              <button
                type="button"
                onClick={() => setShowCurrencyPicker(true)}
                className="flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-1.5 text-sm font-medium text-foreground transition-all duration-200 hover:border-primary/40 hover:bg-primary/10 active:scale-95"
              >
                <span>{currency.flag}</span>
                <span>{currency.code}</span>
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
              </button>
            </div>

            {/* Price display */}
            <div className="mb-6 flex items-center justify-between">
              <span className="text-2xl font-bold text-gradient-gold font-heading">
                {currency.symbol}{price > 0 ? price.toFixed(2) : "0.00"}
              </span>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">
                  {currency.symbol}
                </span>
                <input
                  id="price-input"
                  type="number"
                  min={MIN_PRICE}
                  max={MAX_PRICE}
                  step={STEP}
                  value={price === 0 ? "" : price}
                  onChange={handleInput}
                  className="w-28 rounded-xl border border-border bg-secondary py-2 pl-7 pr-3 text-right font-heading text-lg font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200"
                />
              </div>
            </div>

            {/* Slider with gold fill track */}
            <div className="mb-2 relative">
              <div className="absolute top-1/2 left-0 h-2 rounded-full bg-gradient-gold -translate-y-1/2 pointer-events-none transition-all duration-150" style={{ width: `${sliderPercent}%` }} />
              <input
                type="range"
                min={MIN_PRICE}
                max={MAX_PRICE}
                step={STEP}
                value={price}
                onChange={handleSlider}
                className="slider-gold w-full relative z-10"
                aria-label="Rental price slider"
              />
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-muted-foreground">{currency.symbol}{MIN_PRICE}</span>
                <span className="text-xs text-muted-foreground">{currency.symbol}{MAX_PRICE}</span>
              </div>
            </div>

            {/* Animated savings bars */}
            {price > 0 && (
              <div className="mt-6">
                <AnimatedSavingsBar label="At 70%" percent={70} original={price} symbol={currency.symbol} usdEquiv={currency.code !== "USD" ? `$${(priceInUSD * 0.7).toFixed(2)}` : undefined} />
                <AnimatedSavingsBar label="At 80%" percent={80} original={price} symbol={currency.symbol} usdEquiv={currency.code !== "USD" ? `$${(priceInUSD * 0.8).toFixed(2)}` : undefined} />
                <div className="mt-4 flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span className="text-sm text-muted-foreground">
                    You save {currency.symbol}{(price * 0.3).toFixed(2)} &ndash; {currency.symbol}{(price * 0.2).toFixed(2)} per rental
                    {currency.code !== "USD" && (
                      <span className="ml-1 text-primary/60">
                        (${(priceInUSD * 0.3).toFixed(2)} &ndash; ${(priceInUSD * 0.2).toFixed(2)} USD)
                      </span>
                    )}
                  </span>
                </div>
              </div>
            )}

            {/* Calculator toggle */}
            <button
              type="button"
              onClick={() => setCalcOpen((prev) => !prev)}
              className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-95 ${
                calcOpen
                  ? "border-primary bg-primary/15 text-primary shadow-[0_0_16px_hsl(42_92%_56%/0.2)]"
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
          <div className="mx-auto mb-12 flex justify-center animate-fade-up">
            <InlineCalculator currency={currency} onResult={(val) => setPrice(Number.parseFloat(val))} />
          </div>
        )}

        {/* Example cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {examples.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/40 hover:scale-[1.02] hover:glow-gold cursor-default"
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
              <AnimatedSavingsBar label="At 70%" percent={70} original={item.original} symbol="$" />
              <AnimatedSavingsBar label="At 80%" percent={80} original={item.original} symbol="$" />
              <div className="mt-4 flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">You save up to 30%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Currency picker popup */}
      {showCurrencyPicker && (
        <CurrencyPickerPopup
          selected={currency}
          onSelect={(c) => { setCurrency(c); setShowCurrencyPicker(false); }}
          onClose={() => setShowCurrencyPicker(false)}
        />
      )}
    </section>
  );
}

/* -- Animated Savings Bar -- */
function AnimatedSavingsBar({ label, percent, original, symbol, usdEquiv }: { label: string; percent: number; original: number; symbol: string; usdEquiv?: string }) {
  const discounted = original * (percent / 100);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="mb-3 group cursor-default"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="mb-1 flex items-center justify-between">
        <span className={`text-sm font-medium transition-all duration-200 ${hovered ? "text-accent" : "text-primary"}`}>{label}</span>
        <div className="flex items-center gap-2">
          <span className="font-heading text-lg font-bold text-primary">{symbol}{discounted.toFixed(2)}</span>
          {usdEquiv && <span className="text-xs text-muted-foreground">({usdEquiv})</span>}
        </div>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className={`h-full rounded-full bg-gradient-gold animate-bar-fill transition-shadow duration-300 ${
            hovered ? "shadow-[0_0_12px_hsl(42_92%_56%/0.5)]" : ""
          }`}
          style={{ "--bar-width": `${percent}%`, width: `${percent}%` } as React.CSSProperties}
        />
      </div>
    </div>
  );
}

/* -- Currency Picker Popup with Crown Rotator -- */
function CurrencyPickerPopup({ selected, onSelect, onClose }: {
  selected: typeof currencies[0];
  onSelect: (c: typeof currencies[0]) => void;
  onClose: () => void;
}) {
  const [search, setSearch] = useState("");
  const [rotation, setRotation] = useState(0);
  const [activeIndex, setActiveIndex] = useState(() => currencies.findIndex((c) => c.code === selected.code));
  const dialRef = useRef<HTMLDivElement>(null);

  const filtered = search
    ? currencies.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.code.toLowerCase().includes(search.toLowerCase()))
    : currencies;

  /* Crown rotator logic */
  const anglePerItem = 360 / currencies.length;

  function rotateTo(index: number) {
    setActiveIndex(index);
    setRotation(-index * anglePerItem);
  }

  function handleWheel(e: React.WheelEvent) {
    e.preventDefault();
    const direction = e.deltaY > 0 ? 1 : -1;
    const next = (activeIndex + direction + currencies.length) % currencies.length;
    rotateTo(next);
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm" onClick={onClose}>
      <div
        className="relative w-full max-w-md rounded-3xl border border-primary/20 bg-card p-8 glow-gold animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" onClick={onClose} className="absolute right-4 top-4 text-muted-foreground hover:text-foreground transition-colors">
          <X className="h-5 w-5" />
        </button>

        <h3 className="mb-6 text-center font-heading text-xl font-bold text-foreground">Select Currency</h3>

        {/* Crown rotator dial */}
        <div className="relative mx-auto mb-6 h-40 w-40" onWheel={handleWheel}>
          {/* Center display */}
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <div className="flex flex-col items-center rounded-2xl bg-card border border-primary/30 px-5 py-3 shadow-[0_0_24px_hsl(42_92%_56%/0.3)]">
              <span className="text-2xl">{currencies[activeIndex].flag}</span>
              <span className="font-heading text-lg font-bold text-foreground mt-1">{currencies[activeIndex].code}</span>
              <span className="text-xs text-muted-foreground">{currencies[activeIndex].symbol}</span>
            </div>
          </div>

          {/* Rotating ring */}
          <div
            ref={dialRef}
            className="absolute inset-0 transition-transform duration-500 ease-out"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            {currencies.map((c, i) => {
              const angle = i * anglePerItem;
              const isActive = i === activeIndex;
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => rotateTo(i)}
                  className={`absolute left-1/2 top-0 -translate-x-1/2 transition-all duration-300 ${
                    isActive ? "scale-110 opacity-100" : "scale-75 opacity-40"
                  }`}
                  style={{
                    transform: `rotate(${angle}deg) translateY(-60px) rotate(-${angle + rotation}deg)`,
                    transformOrigin: "center 80px",
                  }}
                >
                  <span className="text-lg">{c.flag}</span>
                </button>
              );
            })}
          </div>

          {/* Spin indicator */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs text-muted-foreground animate-pulse">
            scroll to rotate
          </div>
        </div>

        {/* Search bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search currency..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-border bg-secondary py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>

        {/* Currency list */}
        <div className="max-h-48 overflow-y-auto rounded-xl border border-border">
          {filtered.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => onSelect(c)}
              className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-all duration-200 hover:bg-primary/10 active:scale-[0.98] ${
                c.code === selected.code
                  ? "bg-primary/15 border-l-2 border-l-primary"
                  : "border-l-2 border-l-transparent"
              }`}
            >
              <span className="text-lg">{c.flag}</span>
              <div className="flex-1">
                <span className="text-sm font-semibold text-foreground">{c.code}</span>
                <span className="ml-2 text-xs text-muted-foreground">{c.name}</span>
              </div>
              <span className="text-sm text-muted-foreground">{c.symbol}</span>
              {c.code === selected.code && <Check className="h-4 w-4 text-primary" />}
            </button>
          ))}
          {filtered.length === 0 && (
            <p className="px-4 py-3 text-center text-sm text-muted-foreground">No currencies found</p>
          )}
        </div>

        {/* Confirm button */}
        <button
          type="button"
          onClick={() => onSelect(currencies[activeIndex])}
          className="mt-4 w-full rounded-xl bg-gradient-gold py-3 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:opacity-90 hover:shadow-[0_0_24px_hsl(42_92%_56%/0.4)] active:scale-[0.98]"
        >
          Use {currencies[activeIndex].code} ({currencies[activeIndex].symbol})
        </button>
      </div>
    </div>
  );
}

/* -- Inline Calculator -- */
function InlineCalculator({ currency, onResult }: { currency: typeof currencies[0]; onResult: (val: string) => void }) {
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
    if (!display.includes(".")) setDisplay((prev) => `${prev}.`);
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

  const displayVal = Number.parseFloat(display);
  const usdEquiv = currency.code !== "USD" && !Number.isNaN(displayVal) ? convertToUSD(displayVal, currency.code) : null;

  return (
    <div className="w-full max-w-sm rounded-3xl border border-border bg-card p-6 glow-gold transition-all duration-300 hover:glow-gold-strong">
      {/* Display */}
      <div className="mb-4 rounded-2xl bg-background p-5">
        {previousValue !== null && operation && (
          <div className="mb-1 text-right text-sm text-muted-foreground">
            {formatResult(previousValue)} {operation}
          </div>
        )}
        <div className="overflow-x-auto whitespace-nowrap text-right font-heading text-4xl font-bold text-foreground">
          {currency.symbol}{display}
        </div>
        {usdEquiv !== null && (
          <div className="mt-1 text-right text-sm text-primary/60">
            {"\u2248"} ${usdEquiv.toFixed(2)} USD
          </div>
        )}
      </div>

      <button type="button" onClick={handleUseResult} className="mb-4 w-full rounded-xl bg-gradient-gold py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:opacity-90 hover:shadow-[0_0_20px_hsl(42_92%_56%/0.4)] active:scale-[0.98]">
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
  const base = "flex h-12 items-center justify-center rounded-xl text-base font-semibold transition-all duration-200 active:scale-90 hover:scale-105";
  const styles = {
    number: "bg-secondary text-foreground hover:bg-secondary/80 hover:shadow-[0_0_8px_hsl(42_92%_56%/0.1)]",
    secondary: "bg-muted text-muted-foreground hover:bg-muted/80",
    operation: active ? "bg-primary text-primary-foreground animate-glow-pulse" : "bg-primary/15 text-primary hover:bg-primary/25",
    equals: "bg-gradient-gold text-primary-foreground hover:opacity-90 hover:shadow-[0_0_16px_hsl(42_92%_56%/0.4)]",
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
