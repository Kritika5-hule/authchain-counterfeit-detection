import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Trophy, Sparkles, Flame, ShieldCheck, Star } from "lucide-react";

export const Route = createFileRoute("/rewards")({
  head: () => ({
    meta: [
      { title: "Rewards & Trust Score · AuthChain Beauty" },
      { name: "description", content: "Earn points and badges for every verified scan. Build your beauty trust score." },
      { property: "og:title", content: "Rewards & Trust Score · AuthChain Beauty" },
      { property: "og:description", content: "Verified scans, real rewards." },
    ],
  }),
  component: Rewards,
});

const badges = [
  { icon: ShieldCheck, name: "Verified User", got: true, desc: "Complete your first authentic scan." },
  { icon: Sparkles, name: "Smart Buyer", got: true, desc: "Verify 25 products in a month." },
  { icon: Flame, name: "Streak Keeper", got: true, desc: "Scan for 7 days in a row." },
  { icon: Trophy, name: "Guardian", got: false, desc: "Report 3 counterfeit products." },
  { icon: Star, name: "Connoisseur", got: false, desc: "Verify products from 10 different brands." },
  { icon: Award, name: "Luminary", got: false, desc: "Reach a 500-scan milestone." },
];

function Rewards() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] items-start">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Trust score</p>
          <h1 className="mt-2 font-display text-5xl text-primary">Your beauty passport</h1>
          <p className="mt-4" style={{ color: "var(--mocha)" }}>
            Every verified scan builds your trust score and unlocks rewards from partner houses.
          </p>

          <div className="mt-10 rounded-3xl bg-card p-8 ring-1 ring-border shadow-soft">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Trust score</p>
                <p className="font-display text-6xl text-primary">874<span className="text-lg text-muted-foreground">/1000</span></p>
              </div>
              <span className="rounded-full bg-gradient-gold px-4 py-1.5 text-xs font-medium text-primary shadow-gold">Connoisseur tier</span>
            </div>
            <div className="mt-6 h-2.5 w-full overflow-hidden rounded-full bg-accent">
              <div className="h-full bg-gradient-warm" style={{ width: "87.4%" }} />
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
              <Stat k="128" v="Scans" />
              <Stat k="14" v="Day streak" />
              <Stat k="3" v="Reports made" />
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-warm p-8 text-primary-foreground shadow-elegant">
          <Trophy className="h-6 w-6 text-gold" />
          <h2 className="mt-4 font-display text-2xl">Redeem points</h2>
          <p className="text-sm text-primary-foreground/80">Use verified points at partner boutiques.</p>
          <ul className="mt-6 space-y-4">
            {[
              { p: "500 pts", r: "10% off Maison Lumière" },
              { p: "1,200 pts", r: "Miniature from Atelier Grasse" },
              { p: "2,500 pts", r: "Signature palette · House of Ambre" },
            ].map((r) => (
              <li key={r.r} className="flex items-center justify-between rounded-2xl bg-white/10 p-4">
                <span className="text-sm">{r.r}</span>
                <span className="text-xs font-mono text-gold">{r.p}</span>
              </li>
            ))}
          </ul>
          <Link to="/verify" className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-5 py-2.5 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4 text-gold" /> Earn more
          </Link>
        </div>
      </div>

      {/* Badges */}
      <section className="mt-16">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-gold">Badges</p>
            <h2 className="mt-2 font-display text-3xl text-primary">Milestones you've unlocked</h2>
          </div>
          <p className="text-sm text-muted-foreground">3 of 6 earned</p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {badges.map((b) => (
            <div key={b.name} className={`rounded-3xl p-6 ring-1 shadow-soft ${b.got ? "bg-card ring-border" : "bg-muted/50 ring-border/50"}`}>
              <div className={`grid h-14 w-14 place-items-center rounded-2xl ${b.got ? "bg-gradient-gold shadow-gold text-primary" : "bg-accent text-mocha"}`}>
                <b.icon className="h-6 w-6" />
              </div>
              <div className="mt-5 flex items-center gap-2">
                <p className="font-display text-xl text-primary">{b.name}</p>
                {b.got && <span className="rounded-full px-2 py-0.5 text-[10px] font-medium" style={{ background: "oklch(0.94 0.04 130)", color: "var(--success)" }}>Earned</span>}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-2xl bg-accent p-4">
      <p className="font-display text-2xl text-primary">{k}</p>
      <p className="text-[11px] uppercase tracking-widest text-muted-foreground">{v}</p>
    </div>
  );
}
