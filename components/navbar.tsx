import { Film } from "lucide-react";
import Link from "next/link";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-glass">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Film className="h-6 w-6 text-primary" />
          <span className="font-heading text-lg font-bold text-foreground">
            BoltRentalServices
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#how-it-works"
            className="text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            How It Works
          </a>
          <a
            href="#savings"
            className="text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            Savings
          </a>
          <a
            href="#contact"
            className="text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            Contact
          </a>
          <Link
            href="/calculator"
            className="text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            Calculator
          </Link>
        </div>
      </div>
    </nav>
  );
}
