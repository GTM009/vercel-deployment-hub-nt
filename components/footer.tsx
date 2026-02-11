import { Film } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2">
          <Film className="h-5 w-5 text-primary" />
          <span className="font-heading text-sm font-semibold text-foreground">
            BoltRentalServices
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          {"\u00A9"} {new Date().getFullYear()} BoltRentalServices. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
