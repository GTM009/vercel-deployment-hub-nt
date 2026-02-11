import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Calculator } from "@/components/calculator";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calculator — BoltRentalServices",
  description:
    "Quick calculator to estimate your savings on movie and show rentals.",
};

export default function CalculatorPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="flex flex-col items-center justify-center px-6 pt-28 pb-16">
        <div className="mb-8 text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
            Calculator
          </h1>
          <p className="mt-3 text-muted-foreground">
            Quickly calculate your rental savings.
          </p>
        </div>
        <Calculator />
      </section>
      <Footer />
    </main>
  );
}
