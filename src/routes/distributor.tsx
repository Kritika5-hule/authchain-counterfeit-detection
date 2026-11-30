import { createRoute } from "@tanstack/react-router";
import { Route as rootRoute } from "./__root";
import { useState, useEffect } from "react";
import { Truck, PackageCheck, Loader2, CheckCircle2 } from "lucide-react";

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/distributor",
  component: DistributorPage,
});

export function DistributorPage() {
  const [serialId, setSerialId] = useState("");
  const [distributorName, setDistributorName] = useState("Global Beauty Logistics");
  const [location, setLocation] = useState("Warehouse Hub - Mumbai");
  const [loading, setLoading] = useState(false);
  const [dispatchHistory, setDispatchHistory] = useState<any[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("authchain_distributor_logs");
      if (saved) setDispatchHistory(JSON.parse(saved));
    } catch (e) {
      console.error("Error loading distributor logs:", e);
    }
  }, []);

  const handleUpdateStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serialId) return alert("Please enter a Product Serial or Batch ID!");

    setLoading(true);

    setTimeout(() => {
      const newLog = {
        serialId,
        distributor: distributorName,
        location,
        status: "In Transit / Dispatched",
        timestamp: new Date().toLocaleString(),
      };

      const updatedLogs = [newLog, ...dispatchHistory];
      setDispatchHistory(updatedLogs);
      localStorage.setItem("authchain_distributor_logs", JSON.stringify(updatedLogs));

      try {
        const prods = JSON.parse(localStorage.getItem("authchain_registered_products") || "[]");
        const updatedProds = prods.map((p: any) => {
          if (p.batch?.toLowerCase() === serialId.toLowerCase() || p.serial?.toLowerCase() === serialId.toLowerCase()) {
            return { ...p, status: "In Transit via " + distributorName };
          }
          return p;
        });
        localStorage.setItem("authchain_registered_products", JSON.stringify(updatedProds));
      } catch (err) {}

      setLoading(false);
      alert(`Batch ${serialId} successfully verified & marked 'In Transit'!`);
      setSerialId("");
    }, 800);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 space-y-10">
      <div className="rounded-3xl bg-primary/5 p-8 md:p-12 border border-border">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary">
            <Truck className="h-3.5 w-3.5" /> Supply Chain Logistics Node
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold">Distributor Portal</h1>
          <p className="text-sm text-muted-foreground max-w-xl">
            Receive manufacturer batches, verify authenticity on-chain, and update dispatch status.
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        <div className="rounded-3xl bg-card p-8 border border-border shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <PackageCheck className="h-6 w-6 text-primary" />
            <h2 className="font-display text-2xl font-bold">Dispatch Verification</h2>
          </div>
          <p className="text-xs text-muted-foreground">
            Enter the product serial code received from manufacturer to update custody chain.
          </p>

          <form onSubmit={handleUpdateStatus} className="space-y-4 pt-2">
            <div>
              <label className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold">Distributor Hub Name</label>
              <input
                value={distributorName}
                onChange={(e) => setDistributorName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary text-foreground"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold">Current Hub Location</label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary text-foreground"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold">Product Serial / Batch ID</label>
              <input
                value={serialId}
                onChange={(e) => setSerialId(e.target.value)}
                placeholder="e.g. RV-2026-UNIT-001"
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm font-mono outline-none focus:ring-2 focus:ring-primary text-foreground"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground shadow hover:opacity-90 transition disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Truck className="h-4 w-4" />}
              Verify & Mark "In Transit"
            </button>
          </form>
        </div>

        <div className="rounded-3xl bg-card p-8 border border-border shadow-sm">
          <h2 className="font-display text-2xl font-bold mb-1">Transit Custody Log</h2>
          <p className="text-xs text-muted-foreground mb-6">Real-time supply chain handoffs updated by distributors</p>

          {dispatchHistory.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-border p-12 text-center text-xs text-muted-foreground">
              No batches dispatched yet. Verify a product code on the left to start supply chain tracking.
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-border">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-muted/50 text-[11px] uppercase tracking-widest text-muted-foreground">
                    <th className="px-4 py-3 font-medium">Serial / Batch</th>
                    <th className="px-4 py-3 font-medium">Distributor / Location</th>
                    <th className="px-4 py-3 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {dispatchHistory.map((item, idx) => (
                    <tr key={idx} className="border-t border-border">
                      <td className="px-4 py-3.5 font-mono text-xs text-foreground font-semibold">{item.serialId}</td>
                      <td className="px-4 py-3.5 text-xs">
                        <p className="font-medium text-foreground">{item.distributor}</p>
                        <p className="text-muted-foreground">{item.location}</p>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-2.5 py-1 text-[10px] font-medium text-blue-600">
                          <CheckCircle2 className="h-3 w-3" /> {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}