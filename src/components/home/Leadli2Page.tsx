import { useEffect, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { FlyingLeapLogo } from "@/components/FlyingLeapLogo";
import { DiscoveryModal } from "@/components/DiscoveryModal";
import { AIPricingBlock } from "@/components/home/Leadli2Pricing";
import { TickerStrip } from "@/components/home/Leadli2Ticker";
import { DropSubscriptionsSection } from "@/components/home/DropSubscriptionsSection";
import { Chip } from "./leadli2/frame";
import { Hero } from "./leadli2/Hero";
import { Customize } from "./leadli2/Customize";
import { Operate } from "./leadli2/Operate";
import { Industry } from "./leadli2/Industry";
import { RewardMeetThink } from "./leadli2/RewardMeetThink";
import { AiStaff } from "./leadli2/AiStaff";

const NAV = [
  { id: "customize", label: "Customize" },
  { id: "operate", label: "Run Your Business" },
  { id: "industry", label: "Industries" },
  { id: "reward", label: "Rewards" },
  { id: "ai", label: "AI staff" },
];

export function Leadli2Page() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("customize");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const openCall = () => setOpen(true);
  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--v2-bg)" }}>
      <DiscoveryModal open={open} onOpenChange={setOpen} />

      {/* ── Sticky bar ── */}
      <header
        className="sticky top-0 z-50 backdrop-blur-xl"
        style={{
          background: "color-mix(in oklab, var(--v2-bg) 82%, transparent)",
          borderBottom: "1px solid var(--v2-border)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <FlyingLeapLogo className="h-9" variant="light" />
            <span
              className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider"
              style={{
                color: "var(--v2-accent)",
                background: "color-mix(in oklab, var(--v2-accent) 16%, transparent)",
                border: "1px solid color-mix(in oklab, var(--v2-accent) 40%, transparent)",
              }}
            >
              <Sparkles className="w-3 h-3" /> 2.0
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-0.5 overflow-x-auto">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => jump(n.id)}
                className="px-2.5 py-1.5 rounded-md text-[12px] font-semibold whitespace-nowrap transition-colors cursor-pointer"
                style={{
                  color: active === n.id ? "var(--v2-accent)" : "var(--v2-muted)",
                  background:
                    active === n.id
                      ? "color-mix(in oklab, var(--v2-accent) 12%, transparent)"
                      : "transparent",
                }}
              >
                {n.label}
              </button>
            ))}
          </nav>

          <button
            onClick={openCall}
            className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[12px] font-black cursor-pointer transition-transform hover:scale-[1.03]"
            style={{ background: "var(--v2-accent)", color: "#1a1206" }}
          >
            Book a walkthrough <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      <Hero onOpenDiscovery={openCall} />

      <TickerStrip />

      <Customize />

      <div id="operate" className="scroll-mt-20">
        <Operate />
      </div>

      <div id="industry" className="scroll-mt-20">
        <Industry />
      </div>

      <div id="reward" className="scroll-mt-20">
        <RewardMeetThink />
      </div>

      <div id="ai" className="scroll-mt-20">
        <AiStaff onOpenDiscovery={openCall} />
      </div>

      <DropSubscriptionsSection />

      <AIPricingBlock onOpenDiscovery={openCall} />

      {/* ── Final CTA ── */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 v2-grid-bg opacity-20 pointer-events-none" />
        <div
          className="absolute left-1/2 top-0 -translate-x-1/2 w-[720px] h-[360px] rounded-full blur-3xl pointer-events-none v2-drift"
          style={{ background: "var(--v2-accent)", opacity: 0.16 }}
        />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.08] text-[var(--v2-text)]">
            It&apos;s already switched on.
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--v2-muted)]">
            There&apos;s nothing to buy, install, or migrate for any of this. It&apos;s in your
            account right now — the only question is which pieces you turn on first. That&apos;s a
            twenty-minute conversation.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={openCall}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl text-sm font-black cursor-pointer transition-transform hover:scale-[1.03]"
              style={{ background: "var(--v2-accent)", color: "#1a1206" }}
            >
              Book a walkthrough <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="/leadli"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl text-sm font-bold"
              style={{
                color: "var(--v2-text)",
                background: "color-mix(in oklab, var(--v2-surface) 80%, transparent)",
                border: "1px solid var(--v2-border)",
              }}
            >
              See the full platform
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <Chip tone="accent">No migration</Chip>
            <Chip tone="violet">No new cost</Chip>
            <Chip tone="teal">Live today</Chip>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        className="relative py-10"
        style={{ borderTop: "1px solid var(--v2-border)", background: "var(--v2-bg-2)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-5">
          <FlyingLeapLogo className="h-9" variant="light" />
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] font-semibold text-[var(--v2-muted)]">
            <a href="/leadli" className="hover:text-[var(--v2-text)] transition-colors">
              Leadli
            </a>
            <a href="/features" className="hover:text-[var(--v2-text)] transition-colors">
              Changelog
            </a>
            <a href="/estate-planning" className="hover:text-[var(--v2-text)] transition-colors">
              Estate planning
            </a>
            <a href="/signup" className="hover:text-[var(--v2-text)] transition-colors">
              Get started
            </a>
          </div>
          <p className="text-[11px] text-[var(--v2-ui-muted)]">
            © {new Date().getFullYear()} Flying Leap Studio
          </p>
        </div>
      </footer>
    </div>
  );
}
