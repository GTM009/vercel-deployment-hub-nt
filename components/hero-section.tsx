"use client";

import { Play, Tv, Film, Music } from "lucide-react";
import { Button } from "@/components/ui/button";

const platforms = [
  { icon: Tv, label: "Amazon" },
  { icon: Film, label: "Prime Video" },
  { icon: Play, label: "Google Play" },
  { icon: Music, label: "iTunes" },
];

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20">
      {/* Background glow effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-primary/10 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
          <span className="text-sm font-medium text-primary">
            Save up to 30% on every rental
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-heading text-4xl font-bold leading-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          {"Rent Movies & "}
          <span className="text-gradient-gold">Shows</span>
          <br />
          For Less
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Get the latest movies and TV shows on Amazon, Prime Video, Google Play
          {"& iTunes — at 70-80% of the original price."}
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="bg-gradient-gold px-8 text-primary-foreground hover:opacity-90"
            asChild
          >
            <a href="#contact">Get Started</a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-border px-8 text-foreground hover:bg-secondary bg-transparent"
            asChild
          >
            <a href="#how-it-works">See How It Works</a>
          </Button>
        </div>

        {/* Platform icons */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8">
          {platforms.map((platform) => (
            <div
              key={platform.label}
              className="flex flex-col items-center gap-2"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-secondary">
                <platform.icon className="h-5 w-5 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground">
                {platform.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
