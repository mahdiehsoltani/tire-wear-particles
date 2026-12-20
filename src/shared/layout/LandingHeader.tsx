import Link from "next/link";
import { Layers } from "lucide-react";

export function LandingHeader() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5 text-sm font-semibold tracking-wide">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-muted border border-accent/30 text-accent">
            <Layers className="h-4 w-4" />
          </span>
          <span className="text-slate-900">PRESENTATION ENGINE</span>
        </Link>

        <nav className="flex items-center gap-6 text-sm text-slate-600">
          <Link href="/present" className="hover:text-slate-950 transition-colors font-medium">
            Launch Deck
          </Link>
        </nav>
      </div>
    </header>
  );
}