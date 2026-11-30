import { createFileRoute, Link } from "@tanstack/react-router";
import { QrCode, ShieldCheck, Sparkles, ScanLine, Gem, BadgeCheck, Link2, CheckCircle2, Star, Quote, User, LogOut, History, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import heroImage from "@/assets/hero-makeup.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AuthChain Beauty — Authenticity You Can Trust" },
      { name: "description", content: "Verify your makeup before you apply it. Blockchain-backed authenticity for every product." },
      { property: "og:title", content: "AuthChain Beauty — Authenticity You Can Trust" },
      { property: "og:description", content: "Scan any cosmetic and confirm it's genuine, on-chain, in seconds." },
    ],
  }),
  component: Landing,
});

function Landing() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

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
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("authchain_is_logged_in");
    setUser(null);
    window.location.reload();
  };

  return (
    <div>
      {/* USER WELCOME HEADER BAR */}
      {user && (
        <div className="bg-gradient-hero border-b border-border/80 px-6 py-4 transition-all">
          <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-warm text-primary-foreground shadow-gold font-bold">
                <User className="h-5 w-5 text-gold" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-lg text-primary">
                    Welcome back, <span className="italic text-gold">{user.name}</span>!
                  </h2>
                  <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-2.5 py-0.5 text-[11px] font-semibold text-gold border border-gold/20">
                    <ShieldCheck className="h-3 w-3" /> Verified Passport Active
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">Your Beauty Passport is synced with Arbitrum Sepolia.</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/history"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-primary hover:bg-accent transition"
              >
                <History className="h-3.5 w-3.5 text-gold" /> My History
              </Link>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full border border-destructive/30 bg-destructive/5 px-4 py-2 text-xs font-medium text-destructive hover:bg-destructive/10 transition"
              >
                <LogOut className="h-3.5 w-3.5" /> Log out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-gradient-gold opacity-30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-primary/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.22em]" style={{ color: "var(--mocha)" }}>
              <Sparkles className="h-3.5 w-3.5 text-gold" /> Blockchain verified beauty
            </div>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] text-primary md:text-7xl">
              Authenticity <span className="italic text-gold">you can trust</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg" style={{ color: "var(--mocha)" }}>
              Verify your makeup before you apply it. AuthChain Beauty uses distributed ledger technology to protect you from counterfeit cosmetics — from lipstick to skincare.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/verify" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-elegant transition-transform hover:-translate-y-0.5">
                <ScanLine className="h-4 w-4" /> Scan Product
              </Link>
              <Link to="/verify" className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card px-7 py-3.5 text-sm font-medium text-primary shadow-soft transition-colors hover:bg-accent/60">
                <ShieldCheck className="h-4 w-4" /> Check Authenticity
              </Link>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              {[
                { k: "2.4M+", v: "Products verified" },
                { k: "180+", v: "Partner brands" },
                { k: "99.98%", v: "Chain uptime" },
              ].map((s) => (
                <div key={s.v}>
                  <dt className="font-display text-2xl text-primary">{s.k}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] shadow-elegant ring-1 ring-primary/10">
              <img
                src={heroImage}
                alt="Curated luxury makeup — lipstick, foundation and compact powder on golden silk"
                width={1600}
                height={1200}
                className="h-[560px] w-full object-cover"
              />
              <div className="absolute inset-x-6 bottom-6 glass rounded-2xl p-4 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-gold shadow-gold">
                  <QrCode className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-display text-base text-primary">Rouge Velours №07</p>
                  <p className="text-xs text-muted-foreground">Verified · Batch 0xA4F…9E2 · Paris, FR</p>
                </div>
                <BadgeCheck className="h-6 w-6" style={{ color: "var(--success)" }} />
              </div>
            </div>
            <div className="absolute -left-6 -bottom-6 hidden md:flex h-24 w-24 items-center justify-center rounded-3xl bg-primary text-primary-foreground shadow-elegant rotate-[-6deg]">
              <div className="text-center">
                <Gem className="mx-auto h-5 w-5 text-gold" />
                <p className="mt-1 text-[10px] uppercase tracking-widest">Chain</p>
                <p className="font-display text-sm">Sealed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.28em] text-gold">How it works</p>
          <h2 className="mt-3 font-display text-4xl text-primary md:text-5xl">Scan. Verify. Trust.</h2>
          <p className="mt-4" style={{ color: "var(--mocha)" }}>Three effortless steps between you and a genuine product.</p>
        </div>

        <div className="relative mt-14 grid gap-6 md:grid-cols-3">
          {[
            { n: "01", icon: ScanLine, title: "Scan", body: "Point your camera at the QR seal on the package or type the batch code." },
            { n: "02", icon: Link2, title: "Blockchain lookup", body: "We query the distributed ledger for the product's cryptographic signature." },
            { n: "03", icon: CheckCircle2, title: "Instant result", body: "See authenticity, origin, batch and the full chain of custody in one view." },
          ].map((s) => (
            <div key={s.n} className="relative rounded-3xl bg-card p-8 shadow-soft ring-1 ring-border">
              <span className="absolute -top-4 right-6 rounded-full bg-gradient-gold px-3 py-1 text-xs font-mono text-primary shadow-gold">{s.n}</span>
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-warm text-primary-foreground shadow-gold">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 font-display text-2xl text-primary">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BRAND STRIP */}
      <section className="border-y border-border/60 bg-accent/40">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <p className="text-center text-xs uppercase tracking-[0.28em] text-mocha" style={{ color: "var(--mocha)" }}>Trusted by houses of beauty</p>
          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-6">
            {["Maison Lumière", "Atelier Grasse", "House of Ambre", "Terre de Beauté", "Éclat Paris", "Ivoire & Co"].map((b) => (
              <div key={b} className="font-display text-center text-lg text-primary/70 tracking-tight">{b}</div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Why AuthChain</p>
          <h2 className="mt-3 font-display text-4xl text-primary md:text-5xl">Beauty deserves proof.</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { icon: ScanLine, title: "Scan in seconds", body: "Point at the QR seal or type the batch code. Instant chain lookup." },
            { icon: ShieldCheck, title: "Tamper proof", body: "Cryptographic signatures make counterfeits impossible to fake." },
            { icon: Sparkles, title: "Complete story", body: "Ingredients, batch, origin and journey — beautifully transparent." },
          ].map((f) => (
            <article key={f.title} className="group rounded-3xl bg-card p-8 shadow-soft ring-1 ring-border/60 transition-transform hover:-translate-y-1">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-warm text-primary-foreground shadow-gold">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 font-display text-2xl text-primary">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Loved by beauty enthusiasts</p>
          <h2 className="mt-3 font-display text-4xl text-primary md:text-5xl">Real confidence, real people.</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { name: "Amélie R.", role: "Makeup artist", quote: "I verify every new client kit. AuthChain caught a counterfeit palette from an online reseller — priceless." },
            { name: "Priya S.", role: "Skincare devotee", quote: "The chain timeline is gorgeous. Knowing exactly where my serum was made changes how I shop." },
            { name: "Léa D.", role: "Beauty editor", quote: "Elegant, quick, and it just works. Every luxury brand should be on this ledger." },
          ].map((t) => (
            <figure key={t.name} className="rounded-3xl bg-card p-8 ring-1 ring-border shadow-soft">
              <Quote className="h-6 w-6 text-gold" />
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground/85">"{t.quote}"</blockquote>
              <figcaption className="mt-6 flex items-center justify-between">
                <div>
                  <p className="font-display text-lg text-primary">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
                <div className="flex text-gold">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA SECTION (DYNAMIC ACCORDING TO LOGGED IN USER) */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-warm p-12 md:p-16 shadow-elegant">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/30 blur-3xl" />
          <div className="relative max-w-2xl text-primary-foreground">
            <h2 className="font-display text-4xl md:text-5xl">
              {user ? `Ready to verify, ${user.name}?` : "Your next lipstick, verified."}
            </h2>
            <p className="mt-4 text-primary-foreground/85">
              {user
                ? "Your active session is saving all verified products directly to your personal Beauty Passport."
                : "Join the movement for radically honest beauty — one scan at a time."}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/verify" className="inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-medium text-primary shadow-gold transition-transform hover:-translate-y-0.5">
                <ScanLine className="h-4 w-4" /> Start scanning
              </Link>
              {user ? (
                <Link to="/history" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-7 py-3.5 text-sm font-medium text-primary-foreground hover:bg-white/10">
                  <History className="h-4 w-4 text-gold" /> View My Scan History
                </Link>
              ) : (
                <Link to="/login" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-7 py-3.5 text-sm font-medium text-primary-foreground hover:bg-white/10">
                  Create account <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}