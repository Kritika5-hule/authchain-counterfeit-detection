import { createFileRoute } from "@tanstack/react-router";
import { Bell, ShieldAlert, CheckCircle2, Sparkles, Trophy, Info } from "lucide-react";

export const Route = createFileRoute("/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications · AuthChain Beauty" },
      { name: "description", content: "Alerts on counterfeit detections, report updates, and rewards." },
      { property: "og:title", content: "Notifications · AuthChain Beauty" },
      { property: "og:description", content: "Stay in the know." },
    ],
  }),
  component: Notifications,
});

type N = { icon: React.ElementType; title: string; body: string; time: string; tone: "danger" | "ok" | "info" | "gold"; unread?: boolean };

const items: N[] = [
  { icon: ShieldAlert, title: "Counterfeit detected", body: "The Kohl Noir you scanned did not match any on-chain signature.", time: "2h ago", tone: "danger", unread: true },
  { icon: CheckCircle2, title: "Report R-2412 confirmed", body: "Our authenticity team confirmed your report. Thank you for protecting the community.", time: "1d ago", tone: "ok", unread: true },
  { icon: Trophy, title: "Badge unlocked — Streak Keeper", body: "You verified products 7 days in a row. Keep it going!", time: "2d ago", tone: "gold" },
  { icon: Info, title: "New partner brand", body: "Ivoire & Co just joined AuthChain. Their products are now verifiable.", time: "4d ago", tone: "info" },
  { icon: Sparkles, title: "Rewards refreshed", body: "New redemptions from Atelier Grasse now available.", time: "1w ago", tone: "info" },
];

const toneStyles: Record<N["tone"], { bg: string; color?: string }> = {
  danger: { bg: "bg-destructive/10", color: "text-destructive" },
  ok: { bg: "", color: "" },
  info: { bg: "bg-accent", color: "text-primary" },
  gold: { bg: "bg-gradient-gold", color: "text-primary" },
};

function Notifications() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Notifications</p>
          <h1 className="mt-2 font-display text-4xl text-primary flex items-center gap-3">
            <Bell className="h-7 w-7 text-primary" /> Your alerts
          </h1>
        </div>
        <button className="text-sm text-primary hover:text-gold">Mark all read</button>
      </div>

      <ul className="mt-10 space-y-3">
        {items.map((n, i) => {
          const s = toneStyles[n.tone];
          return (
            <li key={i} className={`flex gap-4 rounded-3xl p-5 ring-1 ring-border shadow-soft ${n.unread ? "bg-card" : "bg-card/60"}`}>
              <div
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${s.bg}`}
                style={n.tone === "ok" ? { background: "oklch(0.94 0.04 130)" } : undefined}
              >
                <n.icon className={`h-5 w-5 ${s.color ?? ""}`} style={n.tone === "ok" ? { color: "var(--success)" } : undefined} />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium text-primary">{n.title}</p>
                  <span className="text-xs text-muted-foreground shrink-0">{n.time}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{n.body}</p>
              </div>
              {n.unread && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
