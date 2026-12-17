import type { ReactNode } from "react";

/* ── Tone palette for in-product mockups ── */
export const TONES = {
  accent: {
    color: "var(--v2-accent)",
    bg: "color-mix(in oklab, var(--v2-accent) 15%, transparent)",
    border: "color-mix(in oklab, var(--v2-accent) 38%, transparent)",
  },
  green: {
    color: "var(--v2-green)",
    bg: "color-mix(in oklab, var(--v2-green) 15%, transparent)",
    border: "color-mix(in oklab, var(--v2-green) 36%, transparent)",
  },
  amber: {
    color: "var(--v2-amber)",
    bg: "color-mix(in oklab, var(--v2-amber) 15%, transparent)",
    border: "color-mix(in oklab, var(--v2-amber) 36%, transparent)",
  },
  rose: {
    color: "var(--v2-rose)",
    bg: "color-mix(in oklab, var(--v2-rose) 15%, transparent)",
    border: "color-mix(in oklab, var(--v2-rose) 36%, transparent)",
  },
  blue: {
    color: "var(--v2-blue)",
    bg: "color-mix(in oklab, var(--v2-blue) 15%, transparent)",
    border: "color-mix(in oklab, var(--v2-blue) 36%, transparent)",
  },
  teal: {
    color: "var(--v2-teal)",
    bg: "color-mix(in oklab, var(--v2-teal) 15%, transparent)",
    border: "color-mix(in oklab, var(--v2-teal) 36%, transparent)",
  },
  violet: {
    color: "var(--v2-violet)",
    bg: "color-mix(in oklab, var(--v2-violet) 15%, transparent)",
    border: "color-mix(in oklab, var(--v2-violet) 36%, transparent)",
  },
  muted: {
    color: "var(--v2-ui-muted)",
    bg: "color-mix(in oklab, var(--v2-ui-panel-2) 85%, transparent)",
    border: "var(--v2-ui-line)",
  },
} as const;

export type Tone = keyof typeof TONES;

export function Chip({
  children,
  tone = "muted",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  const t = TONES[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-bold whitespace-nowrap ${className}`}
      style={{ color: t.color, background: t.bg, border: `1px solid ${t.border}` }}
    >
      {children}
    </span>
  );
}

export function Avatar({ label, tone = "blue" }: { label: string; tone?: Tone }) {
  const t = TONES[tone];
  return (
    <span
      className="inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-black shrink-0"
      style={{ color: t.color, background: t.bg, border: `1px solid ${t.border}` }}
    >
      {label}
    </span>
  );
}

export function Dot({ tone = "green" }: { tone?: Tone }) {
  return (
    <span
      className="inline-block w-1.5 h-1.5 rounded-full shrink-0"
      style={{ background: TONES[tone].color }}
    />
  );
}

/* ── Section heading ── */
export function SectionHead({
  eyebrow,
  title,
  intro,
  tone = "accent",
  center = false,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: Tone;
  center?: boolean;
}) {
  const t = TONES[tone];
  return (
    <div className={center ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}>
      <div
        className={`flex items-center gap-2.5 ${center ? "justify-center" : ""}`}
        style={{ color: t.color }}
      >
        <span className="h-px w-7" style={{ background: t.color, opacity: 0.7 }} />
        <span className="text-[11px] font-black uppercase tracking-[0.2em]">{eyebrow}</span>
        <span className="h-px w-7" style={{ background: t.color, opacity: 0.7 }} />
      </div>
      <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[44px] font-black tracking-tight leading-[1.08] text-[var(--v2-text)]">
        {title}
      </h2>
      {intro ? (
        <p className="mt-4 text-base sm:text-lg text-[var(--v2-muted)] leading-relaxed">{intro}</p>
      ) : null}
    </div>
  );
}

/* ── App window chrome for product mockups ── */
export function AppWindow({
  title,
  children,
  rail,
  toolbar,
  className = "",
}: {
  title: string;
  children: ReactNode;
  rail?: ReactNode;
  toolbar?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl overflow-hidden ${className}`}
      style={{
        background: "var(--v2-ui-bg)",
        border: "1px solid var(--v2-ui-line)",
        boxShadow: "0 40px 90px -45px rgba(0,0,0,0.9)",
      }}
    >
      <div
        className="flex items-center gap-2 px-4 h-9"
        style={{ background: "var(--v2-ui-panel)", borderBottom: "1px solid var(--v2-ui-line)" }}
      >
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--v2-rose)" }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--v2-amber)" }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--v2-green)" }} />
        <span
          className="ml-2 text-[11px] font-bold tracking-wide truncate"
          style={{ color: "var(--v2-ui-muted)" }}
        >
          {title}
        </span>
      </div>
      {toolbar}
      <div className="flex">
        {rail}
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </div>
  );
}

export function Rail({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`shrink-0 p-3 space-y-4 ${className}`}
      style={{
        width: 186,
        background: "var(--v2-ui-panel)",
        borderRight: "1px solid var(--v2-ui-line)",
      }}
    >
      {children}
    </div>
  );
}

export function RailLabel({ children }: { children: ReactNode }) {
  return (
    <div
      className="text-[9px] font-black uppercase tracking-[0.16em] mb-1.5"
      style={{ color: "var(--v2-ui-muted)", opacity: 0.75 }}
    >
      {children}
    </div>
  );
}

export function RailItem({
  children,
  active = false,
  tone = "accent",
}: {
  children: ReactNode;
  active?: boolean;
  tone?: Tone;
}) {
  return (
    <div
      className="flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] font-semibold truncate"
      style={
        active
          ? {
              color: TONES[tone].color,
              background: TONES[tone].bg,
              border: `1px solid ${TONES[tone].border}`,
            }
          : { color: "var(--v2-ui-muted)" }
      }
    >
      {children}
    </div>
  );
}

export function Panel({
  children,
  className = "",
  tone,
}: {
  children: ReactNode;
  className?: string;
  tone?: Tone;
}) {
  return (
    <div
      className={`rounded-xl ${className}`}
      style={{
        background: "var(--v2-ui-panel)",
        border: `1px solid ${tone ? TONES[tone].border : "var(--v2-ui-line)"}`,
      }}
    >
      {children}
    </div>
  );
}

/* ── Animated squiggle field ── */
export function SquiggleField({ opacity = 0.45 }: { opacity?: number }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity }}
      preserveAspectRatio="none"
      viewBox="0 0 1200 800"
      fill="none"
    >
      <path
        className="v2-squiggle"
        d="M-20 180 Q 120 120, 240 180 T 480 180 T 720 180 T 960 180 T 1220 180"
        stroke="var(--v2-accent)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        className="v2-squiggle-slow"
        d="M-20 420 Q 150 360, 300 420 T 600 420 T 900 420 T 1220 420"
        stroke="var(--v2-electric)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        className="v2-squiggle"
        d="M-20 640 Q 180 580, 360 640 T 720 640 T 1080 640 T 1220 640"
        stroke="var(--v2-violet)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ── Small "this replaces X" callout ── */
export function Replaces({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-[11px] font-semibold text-[var(--v2-ui-muted)]">
      <span
        className="inline-block w-3.5 h-px"
        style={{ background: "var(--v2-ui-muted)", opacity: 0.6 }}
      />
      <span>Replaces {children}</span>
    </div>
  );
}
