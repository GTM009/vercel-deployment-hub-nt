import { Zap, Send, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card p-12 text-center glow-gold transition-all duration-300 hover:glow-gold-strong">
          {/* Glow background */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]" />
          </div>

          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Quick Response
              </span>
            </div>

            <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl text-balance">
              Ready to Save?
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
              Drop us a message with the movie or show you want, and we{"'"}ll
              get you the best deal within minutes.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="bg-gradient-gold px-8 text-primary-foreground hover:opacity-90 transition-all duration-200 hover:scale-105 hover:shadow-[0_0_30px_hsl(42_92%_56%/0.4)] active:scale-95"
                asChild
              >
                <a
                  href="https://t.me/BoltRentalServices"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Contact Us on Telegram
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/30 px-8 text-primary hover:bg-primary/10 bg-transparent transition-all duration-200 hover:scale-105 hover:shadow-[0_0_20px_hsl(42_92%_56%/0.2)] active:scale-95"
                asChild
              >
                <a
                  href="https://t.me/OurWorkProofs"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ShieldCheck className="mr-2 h-4 w-4" />
                  Work Proofs
                </a>
              </Button>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              {"No subscriptions \u2022 No hidden fees \u2022 Pay per rental"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
