import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Palette, Trash2, ShieldCheck, ShieldAlert, ExternalLink, Activity } from "lucide-react";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Scan History · AuthChain Beauty" },
      { name: "description", content: "Every product you've verified — brand, batch, result, and blockchain record." },
      { property: "og:title", content: "Scan History · AuthChain Beauty" },
      { property: "og:description", content: "Browse your full verification history." },
    ],
  }),
  component: History,
});

// Default Fallback Mock Data
const defaultRows = [
  { id: "RV07-2026-A4F1", name: "Rouge Velours №07", brand: "Maison Lumière", type: "Lipstick", status: "Authentic", date: "Jul 27, 2026" },
  { id: "SF04-2026-B291", name: "Soie Foundation 04N", brand: "Atelier Grasse", type: "Foundation", status: "Authentic", date: "Jul 26, 2026" },
  { id: "CP-OR-91X", name: "Compact Poudre Or", brand: "House of Ambre", type: "Compact", status: "Authentic", date: "Jul 25, 2026" },
  { id: "KN-1290", name: "Kohl Noir (suspicious)", brand: "Unknown reseller", type: "Eyeliner", status: "Fake", date: "Jul 24, 2026" },
  { id: "SR-BALM-11", name: "Baume Sérénité", brand: "Maison Lumière", type: "Balm", status: "Authentic", date: "Jul 22, 2026" },
];

interface HistoryRow {
  id: string;
  name: string;
  brand: string;
  type: string;
  status: "Authentic" | "Fake";
  date: string;
}

export function History() {
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<HistoryRow[]>([]);

  // LocalStorage se Live Scanned Data Load Karein
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem("authchain_scan_history");
      if (savedHistory) {
        const parsed = JSON.parse(savedHistory);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const formatted: HistoryRow[] = parsed.map((item: any) => ({
            id: item.id || "N/A",
            name: item.productName || "Unknown Product",
            brand: item.brandName || "Unverified",
            type: item.isAuthentic ? "Cosmetics" : "Counterfeit Flag",
            status: item.isAuthentic ? "Authentic" : "Fake",
            date: item.scannedAt ? item.scannedAt.split(",")[0] : new Date().toLocaleDateString(),
          }));

          setRows(formatted);
          return;
        }
      }
    } catch (err) {
      console.error("Failed to load history from local storage:", err);
    }

    setRows(defaultRows as HistoryRow[]);
  }, []);

  const handleClearHistory = () => {
    if (confirm("Are you sure you want to clear scan history?")) {
      localStorage.removeItem("authchain_scan_history");
      setRows([]);
    }
  };

  const filtered = rows.filter((r) =>
    (r.name + r.brand + r.id).toLowerCase().includes(q.toLowerCase())
  );

  const authenticCount = rows.filter((r) => r.status === "Authentic").length;
  const counterfeitCount = rows.length - authenticCount;

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 space-y-8">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Scan history</p>
          <h1 className="mt-2 font-display text-5xl text-primary">Your Verifications</h1>
          <p className="text-xs text-muted-foreground mt-2">
            Immutable log of all product scans executed on Arbitrum Sepolia.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search product, brand, batch…"
              className="w-72 rounded-full border border-input bg-card pl-9 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          {rows.length > 0 && (
            <button
              onClick={handleClearHistory}
              className="inline-flex items-center gap-2 rounded-full border border-input bg-card px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 hover:border-red-200 transition"
            >
              <Trash2 className="h-4 w-4" /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Analytics Mini Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-card p-5 ring-1 ring-border shadow-soft flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Total Scans</p>
            <p className="font-display text-2xl text-primary mt-1">{rows.length}</p>
          </div>
          <Activity className="h-6 w-6 text-gold" />
        </div>

        <div className="rounded-2xl bg-card p-5 ring-1 ring-border shadow-soft flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Confirmed Genuine</p>
            <p className="font-display text-2xl text-green-600 mt-1">{authenticCount}</p>
          </div>
          <ShieldCheck className="h-6 w-6 text-green-600" />
        </div>

        <div className="rounded-2xl bg-card p-5 ring-1 ring-border shadow-soft flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Threats Caught</p>
            <p className="font-display text-2xl text-destructive mt-1">{counterfeitCount}</p>
          </div>
          <ShieldAlert className="h-6 w-6 text-destructive" />
        </div>
      </div>

      {/* History Table */}
      <div className="overflow-hidden rounded-3xl bg-card shadow-soft ring-1 ring-border">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground">
            No verification history found. Try scanning a product on the Verify page!
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground bg-accent/50">
                <th className="px-6 py-4 font-medium">Product</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium">Batch Code</th>
                <th className="px-6 py-4 font-medium">Scan Date</th>
                <th className="px-6 py-4 font-medium text-right">Verification Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, idx) => (
                <tr key={`${r.id}-${idx}`} className="border-t border-border/60 transition-colors hover:bg-accent/40">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent">
                        <Palette className="h-4 w-4 text-primary" />
                      </span>
                      <span>
                        <span className="block font-medium text-primary">{r.name}</span>
                        <span className="block text-xs text-muted-foreground">{r.brand}</span>
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-foreground/80">{r.type}</td>
                  <td className="px-6 py-5 font-mono text-xs text-muted-foreground">
                    <Link
                      to="/verify"
                      search={{ code: r.id } as any}
                      className="hover:text-gold hover:underline inline-flex items-center gap-1"
                    >
                      {r.id} <ExternalLink className="h-3 w-3 opacity-60" />
                    </Link>
                  </td>
                  <td className="px-6 py-5 text-muted-foreground">{r.date}</td>
                  <td className="px-6 py-5 text-right">
                    {r.status === "Authentic" ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium" style={{ background: "oklch(0.94 0.04 130)", color: "var(--success)" }}>
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--success)" }} /> Authentic
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-destructive/10 px-3 py-1 text-[11px] font-medium text-destructive">
                        <span className="h-1.5 w-1.5 rounded-full bg-destructive" /> Counterfeit
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}