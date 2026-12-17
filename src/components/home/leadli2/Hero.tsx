import { ArrowRight, Sparkles, ChevronRight, Check } from "lucide-react";
import { SquiggleField, TONES } from "./frame";

const NEW_IN_ACCOUNT = [
  "Customize the whole system",
  "Run projects and tasks",
  "Support tickets with SLAs",
  "Industry operations",
  "Loyalty, rewards, gift cards",
  "Meet, record, and document",
  "A staff of AI that never clocks out",
];

export function Hero({ onOpenDiscovery }: { onOpenDiscovery: () => void }) {
  return (
    <section className="relative pt-16 sm:pt-24 pb-20 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 v2-grid-bg opacity-40 pointer-events-none" />
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[760px] h-[420px] rounded-full blur-3xl pointer-events-none v2-drift"
        style={{ background: "var(--v2-accent)", opacity: 0.16 }}
      />
      <div
        className="absolute bottom-0 right-0 w-[420px] h-[320px] rounded-full blur-3xl pointer-events-none v2-drift"
        style={{ background: "var(--v2-electric)", opacity: 0.12 }}
      />
      <SquiggleField />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <div className="max-w-3xl">
          <div
            className="v2-rise inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-black tracking-[0.18em] uppercase mb-7"
            style={{
              background: "color-mix(in oklab, var(--v2-accent) 16%, transparent)",
              color: "var(--v2-accent)",
              border: "1px solid color-mix(in oklab, var(--v2-accent) 40%, transparent)",
            }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Leadli 2.0 is here
          </div>

          <h1 className="v2-rise text-[38px] sm:text-6xl lg:text-[76px] font-black tracking-[-0.03em] leading-[0.98]">
            <span className="block text-[var(--v2-text)]">
              You already know how Leadli gets you clients.
            </span>
            <span className="block" style={{ color: "var(--v2-accent)" }}>
              Now it runs the whole business.
            </span>
          </h1>

          <p
            className="v2-rise mt-7 text-lg sm:text-xl text-[var(--v2-muted)] leading-relaxed max-w-2xl"
            style={{ animationDelay: "0.1s" }}
          >
            Everything that got you found, captured, and booked is still doing its job. What&apos;s
            new is everything after the sale — your projects, your support queue, your industry
            operations, your meeting rooms, and a staff of AI that never clocks out. Built for the
            way small businesses actually run, and customizable down to the object.
          </p>

          <p
            className="v2-rise mt-4 text-sm sm:text-base text-[var(--v2-muted)]/75 leading-relaxed max-w-2xl"
            style={{ animationDelay: "0.14s" }}
          >
            No downloads. No new subscriptions. Nothing to install. It&apos;s already in your
            account.
          </p>

          <div
            className="v2-rise mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            style={{ animationDelay: "0.2s" }}
          >
            <button
              onClick={onOpenDiscovery}
              className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl font-bold text-base transition-all cursor-pointer v2-glow"
              style={{ background: "var(--v2-accent)", color: "#1a1206" }}
            >
              <strong>Book a discovery call</strong>
              <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="#customize"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-bold text-base text-[var(--v2-text)] transition-colors hover:bg-white/5"
              style={{
                background: "color-mix(in oklab, var(--v2-surface) 80%, transparent)",
                border: "1px solid var(--v2-border)",
              }}
            >
              <span>Take the tour</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* ── What landed in your account ── */}
        <div
          className="v2-rise mt-14 rounded-2xl p-6 sm:p-8"
          style={{
            background: "color-mix(in oklab, var(--v2-accent) 7%, var(--v2-surface))",
            border: "1px solid color-mix(in oklab, var(--v2-accent) 38%, transparent)",
          }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span
              className="text-[10px] font-black uppercase tracking-[0.2em]"
              style={{ color: "var(--v2-accent)" }}
            >
              New in your account
            </span>
            <span className="text-[11px] font-bold text-[var(--v2-muted)]">
              Already switched on — nothing to buy
            </span>
          </div>

          <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-3">
            {NEW_IN_ACCOUNT.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-[var(--v2-text)]">
                <span
                  className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: "color-mix(in oklab, var(--v2-accent) 26%, transparent)",
                    color: "var(--v2-accent)",
                  }}
                >
                  <Check className="w-2.5 h-2.5" strokeWidth={4} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* ── Stats ── */}
        <div
          className="v2-rise mt-10 grid grid-cols-3 gap-3 sm:gap-5 max-w-2xl"
          style={{ animationDelay: "0.32s" }}
        >
          {[
            { v: "2.6x", l: "Faster processing" },
            { v: "7", l: "AI teammates" },
            { v: "$40", l: "Flat AI / workspace" },
          ].map((s) => (
            <div
              key={s.l}
              className="rounded-2xl py-4 px-3"
              style={{
                background: "color-mix(in oklab, var(--v2-surface) 65%, transparent)",
                border: "1px solid var(--v2-border)",
              }}
            >
              <div
                className="text-2xl sm:text-4xl font-black"
                style={{ color: TONES.accent.color }}
              >
                {s.v}
              </div>
              <div className="mt-1 text-[10px] sm:text-[11px] font-semibold text-[var(--v2-muted)] uppercase tracking-wider">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
