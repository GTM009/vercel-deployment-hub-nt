import { Check } from "lucide-react";

const examples = [
  {
    title: "New Release Movie",
    original: "$5.99",
    discounted70: "$4.19",
    discounted80: "$4.79",
  },
  {
    title: "Latest TV Episode",
    original: "$3.99",
    discounted70: "$2.79",
    discounted80: "$3.19",
  },
  {
    title: "Premium 4K Movie",
    original: "$19.99",
    discounted70: "$13.99",
    discounted80: "$15.99",
  },
];

export function SavingsSection() {
  return (
    <section id="savings" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
            Your Savings
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            See how much you save on every rental. The more you rent, the more
            you save.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {examples.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:glow-gold"
            >
              <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
                {item.title}
              </h3>

              {/* Original price */}
              <div className="mb-4">
                <span className="text-sm text-muted-foreground">
                  Original Price
                </span>
                <p className="text-2xl font-bold text-foreground line-through decoration-destructive">
                  {item.original}
                </p>
              </div>

              {/* Discounted prices */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between rounded-lg bg-primary/5 px-4 py-3">
                  <span className="text-sm font-medium text-primary">
                    At 70%
                  </span>
                  <span className="font-heading text-lg font-bold text-primary">
                    {item.discounted70}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-primary/5 px-4 py-3">
                  <span className="text-sm font-medium text-primary">
                    At 80%
                  </span>
                  <span className="font-heading text-lg font-bold text-primary">
                    {item.discounted80}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">
                  You save up to 30%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
