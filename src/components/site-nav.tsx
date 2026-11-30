import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Sparkles, Bell, Wallet } from "lucide-react";
import { connectWallet } from "../lib/web3";

const links = [
  { to: "/", label: "Home" },
  { to: "/verify", label: "Verify" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/distributor", label: "Distributor" },
  { to: "/history", label: "History" },
  { to: "/rewards", label: "Rewards" },
  { to: "/brands", label: "Brands" },
  { to: "/about", label: "About" },
];

export function SiteNav() {
  const [account, setAccount] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnectWallet = async () => {
    setIsConnecting(true);
    const walletData = await connectWallet();
    if (walletData) {
      setAccount(walletData.account);
    }
    setIsConnecting(false);
  };

  return (
    <header className="sticky top-0 z-40 glass border-b border-border/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-warm shadow-gold">
            <Sparkles className="h-4 w-4 text-cream" strokeWidth={2.2} />
          </span>
          <div className="leading-tight">
            <div className="font-display text-lg font-semibold text-primary">AuthChain</div>
            <div className="text-[10px] uppercase tracking-[0.22em]" style={{ color: "var(--mocha)" }}>Beauty</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to as any}
              className="px-4 py-2 text-sm font-medium text-foreground/70 rounded-full transition-colors hover:text-primary hover:bg-accent/60"
              activeProps={{ className: "px-4 py-2 text-sm font-medium rounded-full text-primary bg-accent/70" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to={"/notifications" as any} aria-label="Notifications" className="relative hidden sm:grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-primary hover:bg-accent">
            <Bell className="h-4 w-4" />
            <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-gold" />
          </Link>

          {/* MetaMask Connect Wallet Button Integration */}
          {account ? (
            <button
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-2.5 text-sm font-medium text-primary shadow-sm"
              title={account}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              {`${account.substring(0, 6)}...${account.substring(account.length - 4)}`}
            </button>
          ) : (
            <button
              onClick={handleConnectWallet}
              disabled={isConnecting}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card px-4 py-2.5 text-sm font-medium text-primary hover:bg-accent transition-all active:scale-95"
            >
              <Wallet className="h-4 w-4 text-primary" />
              {isConnecting ? "Connecting..." : "Connect Wallet"}
            </button>
          )}

          <Link
            to={"/verify" as any}
            className="hidden sm:inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5"
          >
            Scan Product
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60">
      <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} AuthChain Beauty — Authenticity you can trust.</p>
        <p className="text-xs uppercase tracking-[0.25em] text-gold">Verified on chain</p>
      </div>
    </footer>
  );
}