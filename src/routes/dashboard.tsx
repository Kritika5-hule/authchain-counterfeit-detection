import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { 
  Package, 
  ShieldCheck, 
  Plus, 
  ScanLine, 
  History, 
  User, 
  LogOut, 
  Link2, 
  Sparkles,
  ShieldAlert,
  QrCode,
  ArrowUpRight,
  CheckCircle2,
  Download,
  X,
  Printer
} from "lucide-react";
import { useState, useEffect } from "react";
import { registerProductOnChain } from "../lib/web3";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Brand Dashboard · AuthChain Beauty" },
      { name: "description", content: "Per-piece product registration and QR code generator." },
    ],
  }),
  component: Dashboard,
});

export function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [registeredProducts, setRegisteredProducts] = useState<any[]>([]);
  const [scanHistory, setScanHistory] = useState<any[]>([]);

  // Per Piece Form State
  const [pieceName, setPieceName] = useState("");
  const [batchRef, setBatchRef] = useState("");
  const [serialId, setSerialId] = useState("");
  const [loading, setLoading] = useState(false);

  // QR Modal State
  const [activeQR, setActiveQR] = useState<{ serialId: string; productName: string; qrUrl: string } | null>(null);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("authchain_is_logged_in") === "true";
    const savedUser = localStorage.getItem("authchain_user");

    if (isLoggedIn && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Error parsing user state:", e);
      }
    }

    try {
      const savedProds = localStorage.getItem("authchain_registered_products");
      if (savedProds) {
        const parsed = JSON.parse(savedProds);
        if (Array.isArray(parsed)) setRegisteredProducts(parsed);
      }
    } catch (e) {
      console.error("Error loading products:", e);
    }

    try {
      const savedScans = localStorage.getItem("authchain_scan_history");
      if (savedScans) {
        const parsed = JSON.parse(savedScans);
        if (Array.isArray(parsed)) setScanHistory(parsed);
      }
    } catch (e) {
      console.error("Error loading scan history:", e);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("authchain_is_logged_in");
    setUser(null);
    navigate({ to: "/login" });
  };

  // Register Individual Piece / Serial Unit
  const handleRegisterPiece = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pieceName || !serialId) {
      alert("Please enter Product Name and Piece Serial ID!");
      return;
    }

    setLoading(true);
    try {
      const activeBrand = user?.name || "Maison Lumière";
      const mfgTimestamp = Math.floor(Date.now() / 1000);

      // 1. Blockchain Call for Piece
      await registerProductOnChain(serialId, activeBrand, pieceName, batchRef || "SINGLE-UNIT", mfgTimestamp);

      // 2. Storage Sync
      const newPiece = {
        name: pieceName,
        brand: activeBrand,
        batch: serialId,
        units: 1,
        status: "On chain",
        type: "Individual Piece",
        createdAt: new Date().toLocaleDateString(),
      };

      const updated = [newPiece, ...registeredProducts];
      setRegisteredProducts(updated);
      localStorage.setItem("authchain_registered_products", JSON.stringify(updated));

      // 3. Generate QR Code carrying exact Serial ID
      const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(serialId)}`;

      setActiveQR({
        serialId,
        productName: pieceName,
        qrUrl: qrApiUrl,
      });

      setPieceName("");
      setBatchRef("");
      setSerialId("");
    } catch (err: any) {
      alert("Registration failed: " + (err.message || "MetaMask error"));
    } finally {
      setLoading(false);
    }
  };

  const generateQRForExisting = (p: any) => {
    const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(p.batch)}`;
    
    setActiveQR({
      serialId: p.batch,
      productName: p.name,
      qrUrl: qrApiUrl,
    });
  };

  const authenticScansCount = scanHistory.filter((s) => s.isAuthentic || s.status === "Authentic").length;

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 space-y-10">
      {/* Header Section */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-warm p-8 md:p-12 text-primary-foreground shadow-elegant">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/30 blur-3xl pointer-events-none" />
        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs uppercase tracking-[0.22em] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-gold" /> Piece-Level Serial Registry
            </div>
            <h1 className="font-display text-4xl md:text-5xl">
              {user ? `${user.name}'s Dashboard` : "Manufacturer Suite"}
            </h1>
            <p className="text-sm text-primary-foreground/80 max-w-xl">
              Register individual cosmetic pieces on Arbitrum Sepolia and generate scannable QR seals.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/brands"
              className="inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-medium text-primary shadow-gold transition hover:-translate-y-0.5"
            >
              <Plus className="h-4 w-4 text-gold" /> Register Batch
            </Link>
            {user && (
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-medium text-white hover:bg-white/20 transition"
              >
                <LogOut className="h-4 w-4" /> Exit
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid gap-6 md:grid-cols-4">
        <div className="rounded-3xl bg-card p-6 shadow-soft ring-1 ring-border flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-muted-foreground">Registered Serials</span>
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-accent text-primary">
              <Package className="h-5 w-5" />
            </span>
          </div>
          <div className="mt-6">
            <p className="font-display text-4xl text-primary">{registeredProducts.length}</p>
            <p className="mt-1 text-xs text-muted-foreground">Unique items on-chain</p>
          </div>
        </div>

        <div className="rounded-3xl bg-card p-6 shadow-soft ring-1 ring-border flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-muted-foreground">Total Lookups</span>
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-accent text-primary">
              <ScanLine className="h-5 w-5" />
            </span>
          </div>
          <div className="mt-6">
            <p className="font-display text-4xl text-primary">{scanHistory.length}</p>
            <p className="mt-1 text-xs text-muted-foreground">{authenticScansCount} confirmed genuine</p>
          </div>
        </div>

        <div className="rounded-3xl bg-card p-6 shadow-soft ring-1 ring-border flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-muted-foreground">Threat Shield</span>
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-destructive/10 text-destructive">
              <ShieldAlert className="h-5 w-5" />
            </span>
          </div>
          <div className="mt-6">
            <p className="font-display text-4xl text-primary">
              {scanHistory.length - authenticScansCount}
            </p>
            <p className="mt-1 text-xs text-destructive font-medium">Counterfeits Blocked</p>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-gold p-6 text-primary shadow-gold flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-primary/80">Network Status</span>
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary/10">
              <Link2 className="h-5 w-5 text-primary" />
            </span>
          </div>
          <div className="mt-6">
            <p className="font-display text-2xl">Arbitrum Sepolia</p>
            <p className="mt-1 text-xs text-primary/80">100% On-Chain Sync</p>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        {/* Registered Serials Table */}
        <div className="rounded-3xl bg-card p-8 shadow-soft ring-1 ring-border">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display text-2xl text-primary">Registered Piece Registry</h2>
              <p className="text-xs text-muted-foreground mt-1">Individual serial codes bound to cryptographic QR seals</p>
            </div>
          </div>

          {registeredProducts.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-border p-12 text-center space-y-3">
              <QrCode className="h-10 w-10 mx-auto text-muted-foreground/60" />
              <p className="text-sm text-primary font-medium">No pieces registered yet</p>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                Use the right form to register an individual piece and generate its QR code.
              </p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl ring-1 ring-border">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-accent/60 text-[11px] uppercase tracking-widest text-muted-foreground">
                    <th className="px-5 py-3.5 font-medium">Product / Serial</th>
                    <th className="px-5 py-3.5 font-medium">Status</th>
                    <th className="px-5 py-3.5 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {registeredProducts.map((prod, idx) => (
                    <tr key={`${prod.batch}-${idx}`} className="border-t border-border/60 hover:bg-accent/40 transition">
                      <td className="px-5 py-4">
                        <p className="font-medium text-primary">{prod.name}</p>
                        <p className="font-mono text-xs text-muted-foreground">{prod.batch}</p>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium" style={{ background: "oklch(0.94 0.04 130)", color: "var(--success)" }}>
                          <CheckCircle2 className="h-3 w-3" /> Sealed
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          onClick={() => generateQRForExisting(prod)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs text-primary-foreground hover:opacity-90 transition"
                        >
                          <QrCode className="h-3.5 w-3.5 text-gold" /> View QR
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Per-Piece Registration Form */}
        <div className="rounded-3xl bg-gradient-warm p-8 text-primary-foreground shadow-elegant space-y-4">
          <div className="flex items-center gap-2">
            <QrCode className="h-6 w-6 text-gold" />
            <h2 className="font-display text-2xl">Per-Piece Registration</h2>
          </div>
          <p className="text-xs text-primary-foreground/80">
            Register individual pieces to generate unique QR codes for webcam scanning.
          </p>

          <form onSubmit={handleRegisterPiece} className="space-y-4 pt-2">
            <div>
              <label className="text-[11px] uppercase tracking-widest text-primary-foreground/70">Product Name</label>
              <input
                value={pieceName}
                onChange={(e) => setPieceName(e.target.value)}
                placeholder="e.g. Rouge Velours Single Unit"
                className="mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold text-white"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-primary-foreground/70">Piece Serial ID (Unique)</label>
              <input
                value={serialId}
                onChange={(e) => setSerialId(e.target.value)}
                placeholder="e.g. RV-2026-UNIT-001"
                className="mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-mono outline-none focus:ring-2 focus:ring-gold text-white"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-primary-foreground/70">Parent Batch Ref (Optional)</label>
              <input
                value={batchRef}
                onChange={(e) => setBatchRef(e.target.value)}
                placeholder="e.g. LOT-2026-A4F1"
                className="mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-mono outline-none focus:ring-2 focus:ring-gold text-white"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-cream px-5 py-3.5 text-sm font-medium text-primary shadow-gold hover:opacity-90 transition disabled:opacity-60"
            >
              {loading ? "Registering Piece..." : "Register Piece & Generate QR"}
            </button>
          </form>
        </div>
      </div>

      {/* QR CODE MODAL DISPLAY */}
      {activeQR && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-sm rounded-3xl bg-card p-6 text-center shadow-2xl ring-1 ring-border space-y-4">
            <button
              onClick={() => setActiveQR(null)}
              className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:bg-accent"
            >
              <X className="h-5 w-5" />
            </button>

            <div>
              <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-widest text-gold font-semibold">
                <CheckCircle2 className="h-3.5 w-3.5" /> Authenticity QR Seal
              </span>
              <h3 className="font-display text-xl text-primary mt-1">{activeQR.productName}</h3>
              <p className="font-mono text-xs text-muted-foreground">{activeQR.serialId}</p>
            </div>

            <div className="mx-auto rounded-2xl border-2 border-dashed border-primary/20 p-4 bg-white inline-block">
              <img src={activeQR.qrUrl} alt="Piece QR Code" className="h-48 w-48 mx-auto" />
            </div>

            <p className="text-[11px] text-muted-foreground">
              Scan this QR code using the webcam scanner on the Verify page!
            </p>

            <div className="flex items-center gap-2 pt-2">
              <a
                href={activeQR.qrUrl}
                download={`${activeQR.serialId}-QR.png`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-medium text-primary-foreground shadow-soft"
              >
                <Download className="h-3.5 w-3.5 text-gold" /> Download Image
              </a>
              <Link
                to="/verify"
                search={{ code: activeQR.serialId } as any}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-accent px-4 py-2.5 text-xs font-medium text-primary hover:bg-accent/80"
              >
                <ScanLine className="h-3.5 w-3.5" /> Direct Verify
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}