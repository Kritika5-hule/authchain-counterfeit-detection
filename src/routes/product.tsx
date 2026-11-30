import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, Factory, Truck, Store, ShieldCheck, Leaf } from "lucide-react";
import productImg from "@/assets/product-lipstick.jpg";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Rouge Velours №07 · AuthChain Beauty" },
      { name: "description", content: "Full authenticity record: ingredients, batch, and on-chain journey for Rouge Velours №07." },
      { property: "og:title", content: "Rouge Velours №07 · AuthChain Beauty" },
      { property: "og:description", content: "Blockchain-verified luxury lipstick record." },
    ],
  }),
  component: Product,
});

const timeline = [
  { icon: Leaf, title: "Sourced", place: "Provence, France", date: "Feb 2, 2026", tx: "0x11ab…" },
  { icon: Factory, title: "Manufactured", place: "Atelier Grasse", date: "Mar 14, 2026", tx: "0x2d90…" },
  { icon: ShieldCheck, title: "Sealed on chain", place: "AuthChain Node #14", date: "Mar 16, 2026", tx: "0xA4F1…" },
  { icon: Truck, title: "Shipped", place: "Paris Distribution", date: "Apr 04, 2026", tx: "0x77e2…" },
  { icon: Store, title: "Retail arrival", place: "Boutique Rue Saint-Honoré", date: "Apr 09, 2026", tx: "0x9cd4…" },
];

function Product() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
        <div className="overflow-hidden rounded-[2rem] shadow-elegant ring-1 ring-border">
          <img src={productImg} alt="Rouge Velours №07 luxury lipstick" width={900} height={1100} loading="lazy" className="h-full w-full object-cover" />
        </div>

        <div>
          <div className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] uppercase tracking-[0.22em]" style={{ background: "oklch(0.94 0.04 130)", color: "var(--success)" }}>
            <BadgeCheck className="h-3.5 w-3.5" /> Authentic · Verified
          </div>
          <h1 className="mt-4 font-display text-5xl text-primary">Rouge Velours <span className="italic text-gold">№07</span></h1>
          <p className="mt-2 text-mocha" style={{ color: "var(--mocha)" }}>Maison Lumière · Matte lipstick, 3.5g</p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <Info label="Batch" value="RV07-2026-A4F1" mono />
            <Info label="Manufactured" value="March 14, 2026" />
            <Info label="Origin" value="Grasse, France" />
            <Info label="Chain tx" value="0xA4F1…7C93E2" mono />
          </div>

          <div className="mt-8 rounded-2xl bg-card p-6 ring-1 ring-border shadow-soft">
            <h3 className="font-display text-xl text-primary">Ingredients</h3>
            <p className="mt-2 text-sm text-foreground/80 leading-relaxed">
              Ricinus Communis (Castor) Seed Oil, Candelilla Cera, Cetyl Ricinoleate, Tocopherol, Rosa Damascena Flower Oil, natural iron oxides. Cruelty-free · Vegan.
            </p>
          </div>

          <Link to="/verify" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground shadow-soft">
            Verify another product
          </Link>
        </div>
      </div>

      {/* Timeline */}
      <section className="mt-20">
        <p className="text-xs uppercase tracking-[0.28em] text-gold">Blockchain record</p>
        <h2 className="mt-2 font-display text-4xl text-primary">The journey, on chain.</h2>

        <ol className="relative mt-12 border-l-2 border-dashed border-gold/40 pl-8 space-y-8">
          {timeline.map((t) => (
            <li key={t.title} className="relative">
              <span className="absolute -left-[42px] grid h-10 w-10 place-items-center rounded-full bg-gradient-warm shadow-gold ring-4 ring-background">
                <t.icon className="h-4 w-4 text-cream" />
              </span>
              <div className="rounded-2xl bg-card p-5 ring-1 ring-border shadow-soft">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <p className="font-display text-xl text-primary">{t.title}</p>
                    <p className="text-sm text-muted-foreground">{t.place}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">{t.date}</p>
                    <p className="mt-1 font-mono text-[11px] text-gold">{t.tx}</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

function Info({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="rounded-xl bg-card p-4 ring-1 ring-border">
      <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
      <p className={`mt-1 text-sm text-primary ${mono ? "font-mono" : ""}`}>{value}</p>
    </div>
  );
}
