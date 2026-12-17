import { ArrowRight, Sparkles, ChevronRight, Check } from "lucide-react";
import { SquiggleField, TONES } from "./frame";

const ONE_POINT_OH = [
  "Get found",
  "Capture the lead",
  "Book the appointment",
  "Follow up",
  "Close the matter",
];

const TWO_POINT_OH = [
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
            <span className="block text-[var(--v2-text)]">1.0 won you the work.</span>
            <span className="block" style={{ color: "var(--v2-accent)" }}>
              2.0 runs the business.
            </span>
          </h1>

          <p
            className="v2-rise mt-7 text-lg sm:text-xl text-[var(--v2-muted)] leading-relaxed max-w-2xl"
            style={{ animationDelay: "0.1s" }}
          >
            Leadli 1.0 was built to get you found, capture the lead, and book the appointment. 2.0
            is built to run the rest of it — your projects, your support queue, your industry
            operations, and a staff of AI that never clocks out. Built for the way small businesses
            actually run, and customizable down to the object.
          </p>

          <p
            className="v2-rise mt-4 text-sm sm:text-base text-[var(--v2-muted)]/75 leading-relaxed max-w-2xl"
            style={{ animationDelay: "0.14s" }}
          >
            No downloads. No new subscriptions. Nothing to install. It's already in your account.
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

        {/* ── 1.0 → 2.0 transformation ── */}
        <div
          className="v2-rise mt-14 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-3 lg:gap-5 items-stretch"
          style={{ animationDelay: "0.26s" }}
        >
          <div
            className="rounded-2xl p-5 sm:p-6"
            style={{
              background: "color-mix(in oklab, var(--v2-surface) 55%, transparent)",
              border: "1px solid var(--v2-border)",
            }}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--v2-muted)]">
                Leadli 1.0
              </span>
              <span className="text-[11px] font-bold text-[var(--v2-muted)]">Win the work</span>
            </div>
            <ul className="mt-4 space-y-2">
              {ONE_POINT_OH.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-[var(--v2-muted)]">
                  <Check className="w-3.5 h-3.5 shrink-0 opacity-50" strokeWidth={3} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-center py-1 lg:py-0">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center"
              style={{
                background: "color-mix(in oklab, var(--v2-accent) 16%, transparent)",
                border: "1px solid color-mix(in oklab, var(--v2-accent) 45%, transparent)",
                color: "var(--v2-accent)",
              }}
            >
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>

          <div
            className="rounded-2xl p-5 sm:p-6"
            style={{
              background: "color-mix(in oklab, var(--v2-accent) 8%, var(--v2-surface))",
              border: "1px solid color-mix(in oklab, var(--v2-accent) 42%, transparent)",
            }}
          >
            <div className="flex items-center justify-between gap-3">
              <span
                className="text-[10px] font-black uppercase tracking-[0.2em]"
                style={{ color: "var(--v2-accent)" }}
              >
                Leadli 2.0
              </span>
              <span className="text-[11px] font-bold" style={{ color: "var(--v2-accent)" }}>
                Run the business
              </span>
            </div>
            <ul className="mt-4 space-y-2">
              {TWO_POINT_OH.map((item) => (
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
