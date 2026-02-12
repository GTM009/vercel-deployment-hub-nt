"use client";

import { Play, Tv, Film, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const platforms = [
  { icon: Tv, label: "Amazon" },
  { icon: Film, label: "Prime Video" },
  { icon: Play, label: "Google Play" },
  { icon: Music, label: "iTunes" },
];

export function HeroSection() {
  const [tappedIndex, setTappedIndex] = useState<number | null>(null);

  function handleTap(index: number) {
    setTappedIndex(index);
    setTimeout(() => setTappedIndex(null), 400);
  }

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20">
      {/* Background glow effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-primary/10 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 animate-fade-up">
          <span className="text-sm font-medium text-primary">
            Save up to 30% on every rental
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-heading text-4xl font-bold leading-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl animate-fade-up" style={{ animationDelay: "0.1s" }}>
          {"Rent Movies & "}
          <span className="text-gradient-gold">Shows</span>
          <br />
          For Less
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Get the latest movies and TV shows on Amazon, Prime Video, Google Play
          {"& iTunes \u2014 at 70-80% of the original price."}
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row animate-fade-up" style={{ animationDelay: "0.3s" }}>
          <Button
            size="lg"
            className="bg-gradient-gold px-8 text-primary-foreground hover:opacity-90 transition-all duration-200 hover:scale-105 active:scale-95 hover:shadow-[0_0_30px_hsl(42_92%_56%/0.4)]"
            asChild
          >
            <a href="#contact">Get Started</a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-border px-8 text-foreground hover:bg-secondary bg-transparent transition-all duration-200 hover:scale-105 active:scale-95"
            asChild
          >
            <a href="#how-it-works">See How It Works</a>
          </Button>
        </div>

        {/* Animated Platform icons */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 animate-fade-up" style={{ animationDelay: "0.4s" }}>
          {platforms.map((platform, i) => (
            <button
              key={platform.label}
              type="button"
              onClick={() => handleTap(i)}
              className={`group flex flex-col items-center gap-2 transition-transform duration-200 cursor-pointer ${
                tappedIndex === i ? "scale-110" : "hover:scale-110"
              }`}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-300 ${
                  tappedIndex === i
                    ? "border-primary bg-primary/20 shadow-[0_0_24px_hsl(42_92%_56%/0.5)]"
                    : "border-border bg-secondary group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:shadow-[0_0_16px_hsl(42_92%_56%/0.25)]"
                }`}
              >
                <platform.icon
                  className={`h-5 w-5 transition-all duration-300 ${
                    tappedIndex === i
                      ? "text-accent animate-icon-fill"
                      : "text-primary group-hover:text-accent"
                  }`}
                />
              </div>
              <span
                className={`text-xs transition-colors duration-200 ${
                  tappedIndex === i
                    ? "text-primary font-semibold"
                    : "text-muted-foreground group-hover:text-primary"
                }`}
              >
                {platform.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
