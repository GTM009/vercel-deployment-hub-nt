"use client";

import React from "react"

import { useState, useCallback } from "react";
import { Delete } from "lucide-react";

type Operation = "+" | "-" | "\u00D7" | "\u00F7" | null;

export function Calculator() {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<Operation>(null);
  const [resetNext, setResetNext] = useState(false);

  const handleNumber = useCallback(
    (num: string) => {
      if (resetNext) {
        setDisplay(num);
        setResetNext(false);
      } else {
        setDisplay((prev) => (prev === "0" ? num : prev + num));
      }
    },
    [resetNext],
  );

  const handleDecimal = useCallback(() => {
    if (resetNext) {
      setDisplay("0.");
      setResetNext(false);
      return;
    }
    if (!display.includes(".")) {
      setDisplay((prev) => prev + ".");
    }
  }, [display, resetNext]);

  const handleOperation = useCallback(
    (op: Operation) => {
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
    },
    [display, previousValue, operation, resetNext],
  );

  const handleEquals = useCallback(() => {
    if (previousValue === null || !operation) return;
    const current = Number.parseFloat(display);
    const result = calculate(previousValue, current, operation);
    setDisplay(formatResult(result));
    setPreviousValue(null);
    setOperation(null);
    setResetNext(true);
  }, [display, previousValue, operation]);

  const handleClear = useCallback(() => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setResetNext(false);
  }, []);

  const handleBackspace = useCallback(() => {
    if (resetNext) return;
    setDisplay((prev) => (prev.length > 1 ? prev.slice(0, -1) : "0"));
  }, [resetNext]);

  const handlePercent = useCallback(() => {
    const current = Number.parseFloat(display);
    setDisplay(formatResult(current / 100));
    setResetNext(true);
  }, [display]);

  const handleToggleSign = useCallback(() => {
    const current = Number.parseFloat(display);
    setDisplay(formatResult(-current));
  }, [display]);

  return (
    <div className="w-full max-w-sm rounded-3xl border border-border bg-card p-6 glow-gold">
      {/* Display */}
      <div className="mb-6 rounded-2xl bg-background p-6">
        {previousValue !== null && operation && (
          <div className="mb-1 text-right text-sm text-muted-foreground">
            {formatResult(previousValue)} {operation}
          </div>
        )}
        <div className="text-right font-heading text-4xl font-bold text-foreground overflow-x-auto whitespace-nowrap scrollbar-none">
          {display}
        </div>
      </div>

      {/* Button grid */}
      <div className="grid grid-cols-4 gap-3">
        {/* Row 1: AC, +/-, %, / */}
        <CalcButton onClick={handleClear} variant="secondary">
          AC
        </CalcButton>
        <CalcButton onClick={handleToggleSign} variant="secondary">
          +/-
        </CalcButton>
        <CalcButton onClick={handlePercent} variant="secondary">
          %
        </CalcButton>
        <CalcButton
          onClick={() => handleOperation("\u00F7")}
          variant="operation"
          active={operation === "\u00F7" && resetNext}
        >
          {"\u00F7"}
        </CalcButton>

        {/* Row 2: 7, 8, 9, x */}
        <CalcButton onClick={() => handleNumber("7")}>7</CalcButton>
        <CalcButton onClick={() => handleNumber("8")}>8</CalcButton>
        <CalcButton onClick={() => handleNumber("9")}>9</CalcButton>
        <CalcButton
          onClick={() => handleOperation("\u00D7")}
          variant="operation"
          active={operation === "\u00D7" && resetNext}
        >
          {"\u00D7"}
        </CalcButton>

        {/* Row 3: 4, 5, 6, - */}
        <CalcButton onClick={() => handleNumber("4")}>4</CalcButton>
        <CalcButton onClick={() => handleNumber("5")}>5</CalcButton>
        <CalcButton onClick={() => handleNumber("6")}>6</CalcButton>
        <CalcButton
          onClick={() => handleOperation("-")}
          variant="operation"
          active={operation === "-" && resetNext}
        >
          -
        </CalcButton>

        {/* Row 4: 1, 2, 3, + */}
        <CalcButton onClick={() => handleNumber("1")}>1</CalcButton>
        <CalcButton onClick={() => handleNumber("2")}>2</CalcButton>
        <CalcButton onClick={() => handleNumber("3")}>3</CalcButton>
        <CalcButton
          onClick={() => handleOperation("+")}
          variant="operation"
          active={operation === "+" && resetNext}
        >
          +
        </CalcButton>

        {/* Row 5: 0, ., backspace, = */}
        <CalcButton onClick={() => handleNumber("0")} className="col-span-1">
          0
        </CalcButton>
        <CalcButton onClick={handleDecimal}>.</CalcButton>
        <CalcButton onClick={handleBackspace} variant="secondary">
          <Delete className="mx-auto h-5 w-5" />
        </CalcButton>
        <CalcButton onClick={handleEquals} variant="equals">
          =
        </CalcButton>
      </div>
    </div>
  );
}

function CalcButton({
  children,
  onClick,
  variant = "number",
  active = false,
  className = "",
}: {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "number" | "secondary" | "operation" | "equals";
  active?: boolean;
  className?: string;
}) {
  const baseClasses =
    "flex h-14 items-center justify-center rounded-xl text-lg font-semibold transition-all active:scale-95";

  const variantClasses = {
    number:
      "bg-secondary text-foreground hover:bg-secondary/80",
    secondary:
      "bg-muted text-muted-foreground hover:bg-muted/80",
    operation: active
      ? "bg-primary text-primary-foreground glow-gold-strong"
      : "bg-primary/15 text-primary hover:bg-primary/25",
    equals:
      "bg-gradient-gold text-primary-foreground hover:opacity-90 glow-gold-strong",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

function calculate(a: number, b: number, op: Operation): number {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "\u00D7":
      return a * b;
    case "\u00F7":
      return b !== 0 ? a / b : 0;
    default:
      return b;
  }
}

function formatResult(num: number): string {
  if (Number.isNaN(num) || !Number.isFinite(num)) return "Error";
  const str = num.toString();
  if (str.length > 12) {
    return Number.parseFloat(num.toPrecision(10)).toString();
  }
  return str;
}
