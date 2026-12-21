import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, Send } from "lucide-react";
import { FlyingLeapLogo } from "@/components/FlyingLeapLogo";

/* ─────────────────────────────────────────────────────────────
   Shared chrome for the industry vertical pages.
   Keeps the verticals visually consistent with the homepage
   (cream canvas, navy type, orange accent) without duplicating
   the homepage's dark hero.
   ───────────────────────────────────────────────────────────── */

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Estate Planning", to: "/estate-planning" },
  { label: "Professional Services", to: "/professional-services" },
  { label: "Field Services", to: "/field-services" },
  { label: "Leadli", to: "/leadli" },
] as const;

export function VerticalNav({ onBook, active }: { onBook: () => void; active: string }) {
  return (
    <header className="sticky top-0 z-40 bg-[#0f1530] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center shrink-0">
          <FlyingLeapLogo className="h-11 sm:h-12" variant="light" />
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold">
          {NAV_ITEMS.map((item) => {
            const isActive = item.label === active;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={
                  isActive
                    ? "text-white border-b-2 border-[var(--brand-orange)] pb-1"
                    : "text-white/70 hover:text-white transition-colors"
                }
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href="https://app.leadli.co/"
            target="_blank"
            rel="noreferrer"
            className="text-white/70 hover:text-white transition-colors"
          >
            Login
          </a>
        </nav>

        <button
          onClick={onBook}
          className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[var(--brand-orange)] text-[oklch(0.16_0.04_45)] hover:brightness-110 font-bold text-sm sm:text-base transition-all shadow-lg cursor-pointer shrink-0"
        >
          <strong>Book a call</strong>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}

export function VerticalHero({
  badge,
  title,
  accent,
  sub,
  stats,
  onBook,
  secondary,
}: {
  badge: string;
  title: string;
  accent: string;
  sub: string;
  stats: { value: string; label: string }[];
  onBook: () => void;
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden pt-14 pb-14 sm:pt-20 sm:pb-20 bg-[#fcfbf8]">
      <div className="absolute inset-0 -z-10 pointer-events-none fl-light-grid" />
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="fl-glow absolute -top-28 right-[4%] w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--brand-orange)_20%,transparent),transparent_70%)] blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#12193b] text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] mb-7">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-orange)]" />
          {badge}
        </div>

        <h1 className="fl-rise fl-rise-1 text-[34px] sm:text-5xl lg:text-[64px] font-black text-[#12193b] tracking-[-0.03em] leading-[1.02] max-w-4xl">
          {title} <span className="text-[var(--brand-orange)]">{accent}</span>
        </h1>

        <p className="fl-rise fl-rise-2 mt-6 text-lg sm:text-xl text-slate-700 max-w-3xl leading-relaxed">
          {sub}
        </p>

        <div className="fl-rise fl-rise-3 mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            onClick={onBook}
            className="inline-flex items-center justify-center gap-3 px-7 sm:px-8 py-4 text-base font-black bg-[var(--brand-orange)] hover:brightness-110 text-[oklch(0.16_0.04_45)] rounded-2xl shadow-xl shadow-orange-900/20 transition-all cursor-pointer border-2 border-[#12193b]/10"
          >
            <strong>Book a discovery call</strong>
            <ArrowRight className="w-5 h-5" />
          </button>
          {secondary ? (
            <a
              href={secondary.href}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 text-base font-bold text-[#12193b] rounded-2xl border border-[#12193b]/15 bg-white/70 hover:bg-white transition-colors"
            >
              {secondary.label}
            </a>
          ) : null}
        </div>

        <div className="fl-rise fl-rise-4 mt-12 grid grid-cols-1 sm:grid-cols-3 gap-px bg-slate-200/70 rounded-2xl overflow-hidden border border-slate-200">
          {stats.map((s) => (
            <div key={s.label} className="bg-[#fcfbf8] px-5 py-5">
              <div className="text-2xl sm:text-3xl font-black text-[#12193b] tracking-tight">
                {s.value}
              </div>
              <div className="mt-1 text-xs sm:text-[13px] font-semibold text-slate-600 leading-snug">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Thin orange rule + label. Used sparingly — not above every heading. */
export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="h-px w-8 bg-[var(--brand-orange)]" />
      <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[var(--brand-orange)]">
        {children}
      </span>
    </div>
  );
}

export function VerticalCta({
  onBook,
  title,
  body,
}: {
  onBook: () => void;
  title: string;
  body: string;
}) {
  return (
    <section className="fl-dark-canvas relative overflow-hidden py-20 sm:py-24 text-white">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="fl-dark-grid absolute inset-0" />
        <div className="fl-glow absolute -bottom-24 left-[10%] w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--brand-orange)_45%,transparent),transparent_70%)] blur-3xl" />
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative text-center">
        <h2 className="fl-rise fl-rise-1 text-3xl sm:text-5xl font-black tracking-tight leading-[1.05]">
          {title}
        </h2>
        <p className="fl-rise fl-rise-2 mt-5 text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
          {body}
        </p>
        <div className="fl-rise fl-rise-3 mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onBook}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-base font-black bg-[var(--brand-orange)] hover:brightness-110 text-[oklch(0.16_0.04_45)] rounded-2xl shadow-2xl shadow-orange-900/40 transition-all cursor-pointer border-2 border-white/10"
          >
            <strong>Book a discovery call</strong>
            <ArrowRight className="w-5 h-5" />
          </button>
          <Link
            to="/leadli"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-bold text-white rounded-2xl border border-white/20 bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            See the platform
          </Link>
        </div>
      </div>
    </section>
  );
}

export function VerticalFooter({ onBook }: { onBook: () => void }) {
  return (
    <footer className="bg-white text-slate-700 py-12 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-200">
          <div className="md:col-span-5 space-y-4">
            <FlyingLeapLogo className="h-10" />
            <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
              From automation to strategy, we'll help you launch smarter — not harder.
            </p>
            <a
              href="mailto:support@pappalar.do"
              className="text-sm text-[#3344b8] hover:underline inline-flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4" />
              <span>support@pappalar.do</span>
            </a>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Verticals
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/estate-planning" className="text-slate-600 hover:text-[#3344b8]">
                  Estate Planning
                </Link>
              </li>
              <li>
                <Link to="/professional-services" className="text-slate-600 hover:text-[#3344b8]">
                  Professional Services
                </Link>
              </li>
              <li>
                <Link to="/field-services" className="text-slate-600 hover:text-[#3344b8]">
                  Field Services
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Platform
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/leadli" className="text-slate-600 hover:text-[#3344b8]">
                  Leadli
                </Link>
              </li>
              <li>
                <Link to="/whats-new" className="text-slate-600 hover:text-[#3344b8]">
                  What's new in Leadli
                </Link>
              </li>
              <li>
                <Link to="/features" className="text-slate-600 hover:text-[#3344b8]">
                  Changelog
                </Link>
              </li>
              <li>
                <Link to="/signup" className="text-slate-600 hover:text-[#3344b8]">
                  Start a 30-day trial
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Flying Leap Studio. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href="https://flyingleapstudio.com/privacy-policy/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-800"
            >
              Privacy Policy
            </a>
            <span>•</span>
            <a
              href="https://flyingleapstudio.com/terms-of-service/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-800"
            >
              Terms of Service
            </a>
            <span>•</span>
            <button
              onClick={onBook}
              className="text-[#3344b8] font-bold hover:underline cursor-pointer"
            >
              Book a call
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Small helper: a linked capability row used on both vertical pages. */
export function CapabilityLink({
  to,
  slug,
  name,
  note,
}: {
  to: "/feature/$slug";
  slug: string;
  name: string;
  note: string;
}) {
  return (
    <Link
      to={to}
      params={{ slug }}
      className="group flex items-start gap-4 py-4 border-b border-slate-200 last:border-b-0 hover:border-[var(--brand-orange)]/50 transition-colors"
    >
      <div className="min-w-0 flex-1">
        <div className="text-base font-black text-[#12193b] group-hover:text-[#3344b8] transition-colors">
          {name}
        </div>
        <p className="mt-1 text-sm text-slate-600 leading-relaxed">{note}</p>
      </div>
      <ArrowRight className="w-4 h-4 mt-1.5 text-slate-400 group-hover:text-[var(--brand-orange)] group-hover:translate-x-0.5 transition-all shrink-0" />
    </Link>
  );
}

export { Send };
