import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Building2, Plus, Package, ShieldAlert, TrendingUp, Link2, Upload, Loader2, CheckCircle2, User, QrCode } from "lucide-react";
import { useState, useEffect } from "react";
import { registerProductOnChain } from "../lib/web3";

export const Route = createFileRoute("/brands")({
  head: () => ({
    meta: [
      { title: "Brand Panel · AuthChain Beauty" },
      { name: "description", content: "Register your products, upload batches to the chain, and monitor counterfeit reports." },
      { property: "og:title", content: "Brand Panel · AuthChain Beauty" },
      { property: "og:description", content: "The manufacturer's home for on-chain beauty." },
    ],
  }),
  component: Brands,
});

const defaultProducts = [
  { name: "Rouge Velours №07", type: "Lipstick", batch: "RV07-2026-A4F1", units: 12000, status: "On chain" },
  { name: "Soie Foundation 04N", type: "Foundation", batch: "SF04-2026-B291", units: 8400, status: "On chain" },
  { name: "Baume Sérénité", type: "Balm", batch: "SR-BALM-11", units: 4200, status: "Draft" },
];

function Brands() {
  const navigate = useNavigate();
  const [productsList, setProductsList] = useState<any[]>([]);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [brandName] = useState("Maison Lumière");
  const [productName, setProductName] = useState("");
  const [batchCode, setBatchCode] = useState("");
  const [units, setUnits] = useState("");
  const [mfgDate, setMfgDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("authchain_is_logged_in") === "true";
    const savedUser = localStorage.getItem("authchain_user");

    if (isLoggedIn && savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setUser(parsed);
      } catch (e) {
        console.error("Failed to parse user state:", e);
      }
    }

    try {
      const saved = localStorage.getItem("authchain_registered_products");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProductsList(parsed);
          return;
        }
      }
    } catch (e) {
      console.error("Failed to load products:", e);
    }
    setProductsList(defaultProducts);
  }, []);

  const handlePublishBatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName || !batchCode) {
      alert("Please enter Product Name and Batch Code!");
      return;
    }

    setLoading(true);
    setSuccessMsg("");

    try {
      const activeBrand = user?.name || brandName;
      const mfgTimestamp = mfgDate ? Math.floor(new Date(mfgDate).getTime() / 1000) : Math.floor(Date.now() / 1000);

      // 1. Call Smart Contract Function
      await registerProductOnChain(batchCode, activeBrand, productName, batchCode, mfgTimestamp);

      // 2. Local Storage Sync
      const newProduct = {
        name: productName,
        brand: activeBrand,
        type: "Cosmetics",
        batch: batchCode,
        units: Number(units) || 10000,
        status: "On chain",
        createdAt: new Date().toLocaleDateString(),
      };

      const updated = [newProduct, ...productsList];
      setProductsList(updated);
      localStorage.setItem("authchain_registered_products", JSON.stringify(updated));

      setProductName("");
      setBatchCode("");
      setUnits("");
      setMfgDate("");
      setSuccessMsg(`Successfully published ${batchCode} on Arbitrum Sepolia under ${activeBrand}! Redirecting to Verification...`);

      // 3. Auto Redirect to Verify Page with Auto-Lookup
      setTimeout(() => {
        navigate({ to: `/verify`, search: { code: batchCode } as any });
      }, 1500);
    } catch (error: any) {
      console.error("Failed to register on chain:", error);
      alert(error.reason || error.message || "Transaction failed. Check MetaMask connection.");
    } finally {
      setLoading(false);
    }
  };

  const currentBrandDisplayName = user?.name || brandName;

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Brand panel</p>
          <div className="mt-2 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-warm text-primary-foreground shadow-gold font-bold">
              <User className="h-6 w-6 text-gold" />
            </div>
            <h1 className="font-display text-4xl text-primary">{currentBrandDisplayName}</h1>
          </div>
          <p className="mt-2 text-sm" style={{ color: "var(--mocha)" }}>
            Verified Manufacturer · On-Chain Partner
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <StatCard icon={Package} label="Products on chain" value={String(productsList.length)} trend={`+${productsList.length} registered`} />
        <StatCard icon={ShieldAlert} label="Counterfeit reports" value="0" trend="Shield Active" tone="danger" />
        <StatCard icon={TrendingUp} label="Verifications" value="18,420" trend="+12% this week" tone="gold" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-3xl bg-card p-6 shadow-soft ring-1 ring-border">
          <h2 className="font-display text-2xl text-primary">Registered products ({currentBrandDisplayName})</h2>
          <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[11px] uppercase tracking-widest text-muted-foreground bg-accent/60">
                  <th className="px-5 py-3 text-left font-medium">Product</th>
                  <th className="px-5 py-3 text-left font-medium">Batch / ID</th>
                  <th className="px-5 py-3 text-right font-medium">Units</th>
                  <th className="px-5 py-3 text-right font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {productsList.map((p, idx) => (
                  <tr key={`${p.batch}-${idx}`} className="border-t border-border/60 hover:bg-accent/40">
                    <td className="px-5 py-4">
                      <p className="font-medium text-primary">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{p.brand || currentBrandDisplayName}</p>
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-muted-foreground">{p.batch}</td>
                    <td className="px-5 py-4 text-right font-mono text-xs">{(p.units || 10000).toLocaleString()}</td>
                    <td className="px-5 py-4 text-right">
                      {p.status === "On chain" ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px]" style={{ background: "oklch(0.94 0.04 130)", color: "var(--success)" }}>
                          <Link2 className="h-3 w-3" /> On chain
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] text-mocha" style={{ color: "var(--mocha)" }}>Draft</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-warm p-8 text-primary-foreground shadow-elegant">
          <Upload className="h-6 w-6 text-gold" />
          <h2 className="mt-4 font-display text-2xl">Upload to chain</h2>
          <p className="text-sm text-primary-foreground/80">
            Publish batch under <strong className="text-gold">{currentBrandDisplayName}</strong>.
          </p>

          {successMsg && (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/20 p-3 text-xs text-white">
              <CheckCircle2 className="h-4 w-4 text-gold shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handlePublishBatch} className="mt-6 space-y-4">
            <Field label="Product name" placeholder="Rouge Velours №08" value={productName} onChange={(e) => setProductName(e.target.value)} />
            <Field label="Batch code / Product ID" placeholder="RV08-2026-XXXX" mono value={batchCode} onChange={(e) => setBatchCode(e.target.value)} />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Units" placeholder="12,000" value={units} onChange={(e) => setUnits(e.target.value)} />
              <Field label="Manufactured" placeholder="YYYY-MM-DD" type="date" value={mfgDate} onChange={(e) => setMfgDate(e.target.value)} />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-medium text-primary shadow-gold transition hover:opacity-90 disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin text-primary" /> : <Link2 className="h-4 w-4 text-gold" />}
              {loading ? "Publishing to Arbitrum..." : `Publish as ${currentBrandDisplayName}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, trend, tone }: { icon: React.ElementType; label: string; value: string; trend: string; tone?: "danger" | "gold" }) {
  const bg = tone === "gold" ? "bg-gradient-gold text-primary" : tone === "danger" ? "bg-card ring-1 ring-destructive/20" : "bg-card ring-1 ring-border";
  return (
    <div className={`rounded-3xl p-7 shadow-soft ${bg}`}>
      <div className="flex items-center justify-between">
        <span className={`grid h-11 w-11 place-items-center rounded-2xl ${tone === "gold" ? "bg-primary/10" : "bg-accent"}`}>
          <Icon className="h-5 w-5 text-primary" />
        </span>
        <span className="text-[11px] uppercase tracking-widest text-muted-foreground">{trend}</span>
      </div>
      <p className="mt-6 font-display text-4xl text-primary">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

function Field({ label, placeholder, mono, type = "text", value, onChange }: { label: string; placeholder: string; mono?: boolean; type?: string; value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-widest text-primary-foreground/70">{label}</span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-primary-foreground placeholder:text-primary-foreground/50 outline-none focus:ring-2 focus:ring-gold ${mono ? "font-mono" : ""}`}
      />
    </label>
  );
}