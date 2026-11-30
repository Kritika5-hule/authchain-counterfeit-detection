import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Link2, Fingerprint, Sparkles, Eye, Lock } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About · AuthChain Beauty" },
      { name: "description", content: "How blockchain technology stops counterfeit cosmetics before they reach your skin." },
      { property: "og:title", content: "About · AuthChain Beauty" },
      { property: "og:description", content: "The story and technology behind AuthChain Beauty." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <p className="text-xs uppercase tracking-[0.28em] text-gold">Our mission</p>
      <h1 className="mt-3 font-display text-5xl md:text-6xl text-primary leading-[1.05]">
        Beauty, made <span className="italic text-gold">honest</span>.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-mocha/90" style={{ color: "var(--mocha)" }}>
        Counterfeit cosmetics are a $6B problem — and a health risk. AuthChain Beauty gives every genuine product an unforgeable signature, so you always know what touches your skin.
      </p>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {[
          { icon: Fingerprint, title: "One product, one signature", body: "At the factory, each unit receives a cryptographic ID written to the ledger." },
          { icon: Link2, title: "Chain of custody", body: "Every hand-off — mill, warehouse, retail — is recorded and timestamped." },
          { icon: ShieldCheck, title: "Instant verification", body: "You scan; we compare. If anything is missing or tampered, we tell you." },
        ].map((s) => (
          <div key={s.title} className="rounded-3xl bg-card p-7 ring-1 ring-border shadow-soft">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-gold text-primary shadow-gold">
              <s.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-6 font-display text-2xl text-primary">{s.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-20 rounded-[2.5rem] bg-gradient-warm p-12 text-primary-foreground shadow-elegant">
        <div className="grid gap-10 md:grid-cols-3">
          {[
            { icon: Eye, k: "Transparency", v: "Full traceability from raw material to retail." },
            { icon: Lock, k: "Security", v: "Immutable records, cryptographically signed." },
            { icon: Sparkles, k: "Elegance", v: "Effortless verification, in one scan." },
          ].map((p) => (
            <div key={p.k}>
              <p.icon className="h-6 w-6 text-gold" />
              <p className="mt-4 font-display text-2xl">{p.k}</p>
              <p className="mt-2 text-sm text-primary-foreground/80">{p.v}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 text-center">
        <h2 className="font-display text-3xl text-primary">Ready to trust every product?</h2>
        <Link to="/verify" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm text-primary-foreground shadow-elegant">
          <Sparkles className="h-4 w-4 text-gold" /> Try your first scan
        </Link>
      </div>
    </div>
  );
}
