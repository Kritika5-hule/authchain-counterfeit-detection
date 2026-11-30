import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Upload, ShieldAlert, CheckCircle2, Clock } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/report")({
  head: () => ({
    meta: [
      { title: "Report a Counterfeit · AuthChain Beauty" },
      { name: "description", content: "Spotted a suspicious cosmetic? Report it and help protect the community." },
      { property: "og:title", content: "Report a Counterfeit · AuthChain Beauty" },
      { property: "og:description", content: "Submit fake product reports and track status." },
    ],
  }),
  component: Report,
});

const myReports = [
  { id: "R-2412", product: "Kohl Noir", status: "Confirmed fake", tone: "danger" as const, date: "Jul 24" },
  { id: "R-2398", product: "Serum Éclat (imitation)", status: "Under review", tone: "warn" as const, date: "Jul 12" },
  { id: "R-2377", product: "Powder Compact Gold", status: "Verified authentic", tone: "ok" as const, date: "Jun 30" },
];

function Report() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Fake report system</p>
          <h1 className="mt-2 font-display text-5xl text-primary">See something? Say something.</h1>
          <p className="mt-4" style={{ color: "var(--mocha)" }}>
            Your reports help brands and buyers stay protected. Every submission is reviewed by our authenticity team.
          </p>

          <form
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
            className="mt-8 rounded-3xl bg-card p-8 shadow-soft ring-1 ring-border space-y-5"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Product name" placeholder="e.g. Rouge Velours №07" />
              <Field label="Suspected brand" placeholder="Maison Lumière" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Batch / code (optional)" placeholder="RV07-2026-A4F1" mono />
              <Field label="Where was it purchased?" placeholder="Marketplace, city…" />
            </div>
            <label className="block">
              <span className="text-[11px] uppercase tracking-widest text-muted-foreground">Describe the issue</span>
              <textarea
                rows={4}
                placeholder="Packaging seemed off, missing QR seal, unusual scent…"
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </label>

            <div className="rounded-2xl border border-dashed border-primary/25 bg-accent/40 p-6 text-center">
              <Upload className="mx-auto h-6 w-6 text-primary" />
              <p className="mt-2 text-sm font-medium text-primary">Upload product photo</p>
              <p className="text-xs text-muted-foreground">PNG or JPG · up to 10MB</p>
            </div>

            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground flex items-center gap-2">
                <ShieldAlert className="h-3.5 w-3.5 text-gold" /> Reports are confidential.
              </p>
              <button className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground shadow-soft">
                Submit report
              </button>
            </div>

            {submitted && (
              <div className="rounded-2xl px-4 py-3 text-sm flex items-center gap-2" style={{ background: "oklch(0.94 0.04 130)", color: "var(--success)" }}>
                <CheckCircle2 className="h-4 w-4" /> Thank you — your report has been received.
              </div>
            )}
          </form>
        </div>

        {/* Sidebar */}
        <aside>
          <div className="rounded-3xl bg-gradient-warm p-8 text-primary-foreground shadow-elegant">
            <AlertTriangle className="h-6 w-6 text-gold" />
            <h2 className="mt-4 font-display text-2xl">Why it matters</h2>
            <p className="mt-2 text-sm text-primary-foreground/85">Counterfeit cosmetics can contain unsafe ingredients. Your report protects skin — and reputations.</p>
          </div>

          <div className="mt-6 rounded-3xl bg-card p-6 ring-1 ring-border shadow-soft">
            <h3 className="font-display text-xl text-primary">Your reports</h3>
            <ul className="mt-4 space-y-3">
              {myReports.map((r) => (
                <li key={r.id} className="flex items-center justify-between rounded-2xl bg-accent/40 p-4">
                  <div>
                    <p className="text-sm font-medium text-primary">{r.product}</p>
                    <p className="text-[11px] font-mono text-muted-foreground">{r.id} · {r.date}</p>
                  </div>
                  <StatusPill tone={r.tone} label={r.status} />
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

function StatusPill({ tone, label }: { tone: "danger" | "warn" | "ok"; label: string }) {
  if (tone === "danger") return <span className="rounded-full bg-destructive/10 px-3 py-1 text-[11px] text-destructive">{label}</span>;
  if (tone === "ok") return <span className="rounded-full px-3 py-1 text-[11px] inline-flex items-center gap-1" style={{ background: "oklch(0.94 0.04 130)", color: "var(--success)" }}><CheckCircle2 className="h-3 w-3" /> {label}</span>;
  return <span className="rounded-full bg-gold-soft/40 px-3 py-1 text-[11px] inline-flex items-center gap-1" style={{ color: "var(--mocha)" }}><Clock className="h-3 w-3" /> {label}</span>;
}

function Field({ label, placeholder, mono }: { label: string; placeholder: string; mono?: boolean }) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-widest text-muted-foreground">{label}</span>
      <input
        placeholder={placeholder}
        className={`mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring ${mono ? "font-mono" : ""}`}
      />
    </label>
  );
}
