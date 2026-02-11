import { MessageCircle, CreditCard, Download } from "lucide-react";

const steps = [
  {
    icon: MessageCircle,
    title: "Tell Us What You Want",
    description:
      "Send us the title of the movie or show you want to rent and which platform you prefer.",
  },
  {
    icon: CreditCard,
    title: "Pay the Discounted Price",
    description:
      "You pay only 70-80% of the original rental price. No hidden fees, no subscriptions.",
  },
  {
    icon: Download,
    title: "Enjoy Your Rental",
    description:
      "We process your rental and you get access on your chosen platform within minutes.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Three simple steps to start saving on your digital rentals.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/30 hover:glow-gold"
            >
              {/* Step number */}
              <div className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-gold font-heading text-sm font-bold text-primary-foreground">
                {index + 1}
              </div>

              <div className="mt-4 mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <step.icon className="h-6 w-6 text-primary" />
              </div>

              <h3 className="mb-2 font-heading text-xl font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
