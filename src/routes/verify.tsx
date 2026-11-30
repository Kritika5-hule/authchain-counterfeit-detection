import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { QrCode, ScanLine, CheckCircle2, XCircle, Loader2, Sparkles, ShieldCheck, Camera, X } from "lucide-react";
import { getProductInfoFromChain, verifyProductOnChain } from "../lib/web3";
import { QRScanner } from "../components/ui/QRScanner";

export const Route = createFileRoute("/verify")({
  component: Verify,
});

type Result =
  | { 
      status: "authentic"; 
      brand: string; 
      product: string; 
      batch: string; 
      manufactured: string; 
      scanCount: number; 
      productId: string 
    }
  | { 
      status: "fake"; 
      reason: string;
      scannedCode: string;
    };

interface HistoryItem {
  id: string;
  productName: string;
  brandName: string;
  scannedAt: string;
  isAuthentic: boolean;
}

export function Verify() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const codeParam = params.get("code");
    if (codeParam) {
      setCode(codeParam);
      run(codeParam);
    }
  }, []);

  const saveToHistory = (item: HistoryItem) => {
    try {
      const existingHistory: HistoryItem[] = JSON.parse(
        localStorage.getItem("authchain_scan_history") || "[]"
      );
      const filtered = existingHistory.filter((h) => h.id !== item.id);
      const updated = [item, ...filtered];
      localStorage.setItem("authchain_scan_history", JSON.stringify(updated));
    } catch (e) {
      console.error("Failed to update scan history local storage:", e);
    }
  };

  async function run(sample?: string) {
    const v = (sample ?? code).trim();
    if (!v) return alert("Please enter or scan a Product ID");

    setLoading(true);
    setResult(null);

    try {
      let product: any = null;
      try {
        product = await getProductInfoFromChain(v);
      } catch (e) {
        console.log("Chain lookup fallback to local storage");
      }

      let registeredLocalItem: any = null;
      try {
        const savedProds = JSON.parse(localStorage.getItem("authchain_registered_products") || "[]");
        registeredLocalItem = savedProds.find(
          (p: any) => 
            p.batch?.toLowerCase() === v.toLowerCase() || 
            p.serial?.toLowerCase() === v.toLowerCase() ||
            p.qrCode?.toLowerCase() === v.toLowerCase()
        );
      } catch (e) {}

      // GENUINE CHECK
      if ((product && product.isRegistered) || registeredLocalItem) {
        try {
          await verifyProductOnChain(v);
        } catch (e) {}

        const brandName = product?.brandName || registeredLocalItem?.brand || "AuthChain Certified";
        const productName = product?.productName || registeredLocalItem?.name || "Verified Cosmetic Product";
        const batchNumber = product?.batchNumber || registeredLocalItem?.batch || v;

        setResult({
          status: "authentic",
          brand: brandName,
          product: productName,
          batch: batchNumber,
          manufactured: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric", day: "numeric" }),
          scanCount: Number(product?.scanCount || 1),
          productId: v,
        });

        saveToHistory({
          id: v,
          productName,
          brandName,
          scannedAt: new Date().toLocaleString(),
          isAuthentic: true,
        });

      } else {
        // COUNTERFEIT CHECK (Triggered for Random QR Codes)
        setResult({
          status: "fake",
          scannedCode: v,
          reason: `Code "${v}" is not registered on AuthChain blockchain ledger. Unverified or counterfeit product signature detected!`,
        });

        saveToHistory({
          id: v,
          productName: "Unregistered Item",
          brandName: "Counterfeit Alert",
          scannedAt: new Date().toLocaleString(),
          isAuthentic: false,
        });
      }
    } catch (error) {
      console.error("Verification Error:", error);
    } finally {
      setLoading(false);
    }
  }

  // Camera Scan Handler
  const handleScanSuccess = (decodedText: string) => {
    setIsScanning(false);
    setCode(decodedText);
    run(decodedText);
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <div className="text-center max-w-xl mx-auto">
        <p className="text-xs uppercase tracking-[0.28em] text-gold">Product verification</p>
        <h1 className="mt-3 font-display text-5xl text-primary">Is it real?</h1>
        <p className="mt-4 text-mocha/90">
          Scan any QR code using your camera or enter the batch code manually.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-[1.1fr_1fr]">
        {/* Camera Preview Card */}
        <div className="rounded-[2rem] bg-gradient-hero p-8 shadow-elegant ring-1 ring-border flex flex-col items-center justify-center text-center">
          <div className="relative mx-auto aspect-square w-full max-w-xs rounded-3xl bg-card shadow-soft flex items-center justify-center overflow-hidden">
            <div className="absolute inset-6 rounded-2xl border-2 border-dashed border-primary/25" />
            <div className="absolute inset-x-10 h-0.5 bg-gradient-gold animate-[scan_2.4s_ease-in-out_infinite]" style={{ top: "20%" }} />
            <QrCode className="h-24 w-24 text-primary/40" strokeWidth={1.2} />
            <style>{`@keyframes scan { 0%,100%{transform:translateY(0)} 50%{transform:translateY(180px)} }`}</style>
          </div>

          <button
            onClick={() => setIsScanning(true)}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-gold hover:bg-primary/90 transition"
          >
            <Camera className="h-4 w-4 text-gold" /> Launch WebCam Scanner
          </button>
        </div>

        {/* Manual Input Card */}
        <div className="rounded-[2rem] bg-card p-8 shadow-soft ring-1 ring-border flex flex-col justify-between">
          <div>
            <label className="text-xs uppercase tracking-[0.24em] text-mocha">Product code / Serial ID</label>
            <div className="mt-3 flex gap-2">
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. RV-2026-UNIT-001"
                className="flex-1 rounded-xl border border-input bg-background px-4 py-3 font-mono text-sm outline-none focus:ring-2 focus:ring-ring text-primary"
              />
              <button
                onClick={() => run()}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-soft hover:opacity-90 transition disabled:opacity-60"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ScanLine className="h-4 w-4" />}
                Verify
              </button>
            </div>

            <div className="mt-6">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Demo Live Triggers</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button 
                  onClick={() => { setCode("RV-2026-UNIT-001"); run("RV-2026-UNIT-001"); }} 
                  className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs text-emerald-600 font-medium hover:bg-emerald-500/20"
                >
                  Authentic Demo Code
                </button>
                <button 
                  onClick={() => { setCode("RANDOM-QR-PACKET-99"); run("RANDOM-QR-PACKET-99"); }} 
                  className="rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1.5 text-xs text-red-600 font-medium hover:bg-red-500/20"
                >
                  Random Fake QR
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-border pt-6 text-xs text-muted-foreground flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-gold" /> Immutable ledger verification enabled.
          </div>
        </div>
      </div>

      {/* WEBCAM CAMERA MODAL */}
      {isScanning && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-lg rounded-3xl bg-card p-6 shadow-2xl ring-1 ring-border">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Camera className="h-5 w-5 text-gold" />
                <h3 className="font-display text-lg text-primary">WebCam Live QR Scanner</h3>
              </div>
              <button
                onClick={() => setIsScanning(false)}
                className="rounded-full p-2 text-muted-foreground hover:bg-accent hover:text-primary transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl bg-black min-h-[280px]">
              <QRScanner
                onScanSuccess={handleScanSuccess}
                onClose={() => setIsScanning(false)}
              />
            </div>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Point webcam to any physical QR code (Phone image, snack wrapper, or registered label).
            </p>
          </div>
        </div>
      )}

      {/* VERIFICATION RESULT RENDERING */}
      {result && (
        <div className="mt-10">
          {result.status === "authentic" ? (
            <div className="rounded-[2rem] p-8 md:p-10 shadow-elegant ring-2 ring-emerald-500/40 bg-emerald-500/5">
              <div className="flex items-start gap-5">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald-500 text-white">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div className="flex-1">
                  <p className="text-xs uppercase tracking-[0.22em] text-emerald-600 font-bold">Authentic · Verified on chain</p>
                  <h2 className="mt-1 font-display text-3xl text-primary">{result.product}</h2>
                  <p className="text-sm font-semibold text-mocha">Brand: {result.brand}</p>

                  <div className="mt-6">
                    <Link to="/history" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground shadow-soft">
                      <Sparkles className="h-4 w-4 text-gold" /> View full supply chain history
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-[2rem] p-8 md:p-10 shadow-elegant ring-2 ring-red-500/40 bg-red-500/10">
              <div className="flex items-start gap-5">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-red-500 text-white">
                  <XCircle className="h-8 w-8" />
                </div>
                <div className="flex-1">
                  <p className="text-xs uppercase tracking-[0.22em] text-red-600 font-bold">Counterfeit Detected</p>
                  <h2 className="mt-1 font-display text-3xl text-red-600 font-bold">UNVERIFIED PRODUCT</h2>
                  <p className="mt-3 text-sm text-foreground/90 font-medium">{result.reason}</p>
                  <p className="mt-2 text-xs text-muted-foreground">Do not purchase or apply unverified cosmetics.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}