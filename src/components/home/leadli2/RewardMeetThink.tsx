import {
  Gift,
  Star,
  Sparkles,
  CreditCard,
  Video,
  Mic,
  MonitorUp,
  Circle,
  Scissors,
  BookOpen,
  PenTool,
  Link2,
  Play,
  Hand,
  PhoneOff,
} from "lucide-react";
import { SectionHead, Panel, Chip, TONES, type Tone } from "./frame";

function LoyaltyCard() {
  return (
    <Panel className="p-4 sm:p-5">
      <div className="flex items-center gap-2">
        <Star className="w-4 h-4" style={{ color: "var(--v2-amber)" }} />
        <span className="text-[12px] font-black text-[var(--v2-ui-text)]">Northshore Rewards</span>
        <Chip tone="amber" className="ml-auto">
          Gold tier
        </Chip>
      </div>

      <div className="mt-4 flex items-end gap-2">
        <span className="text-3xl font-black" style={{ color: "var(--v2-amber)" }}>
          1,240
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--v2-ui-muted)] pb-1.5">
          points
        </span>
      </div>

      <div className="mt-2">
        <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--v2-ui-bg)" }}>
          <div
            className="h-full rounded-full"
            style={{
              width: "82%",
              background: "linear-gradient(90deg, var(--v2-amber), var(--v2-accent))",
            }}
          />
        </div>
        <div className="mt-1 flex items-center justify-between text-[9px] font-bold text-[var(--v2-ui-muted)]">
          <span>260 points to a $50 credit</span>
          <span>82%</span>
        </div>
      </div>

      <div className="mt-4 space-y-1.5">
        {[
          ["$25 off any service", "500 pts", "green" as Tone],
          ["Free 30-minute consult", "900 pts", "blue" as Tone],
          ["Priority booking for a year", "1,500 pts", "violet" as Tone],
        ].map(([reward, cost, tone]) => (
          <div
            key={reward}
            className="flex items-center gap-2 rounded-lg px-2.5 py-2"
            style={{ background: "var(--v2-ui-bg)", border: "1px solid var(--v2-ui-line)" }}
          >
            <Gift className="w-3 h-3 shrink-0" style={{ color: TONES[tone as Tone].color }} />
            <span className="text-[10px] font-semibold text-[var(--v2-ui-text)] truncate">
              {reward}
            </span>
            <span
              className="ml-auto text-[9px] font-black whitespace-nowrap"
              style={{ color: TONES[tone as Tone].color }}
            >
              {cost}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[10px] leading-relaxed text-[var(--v2-ui-muted)]">
        Points accrue on every invoice, review, and referral — automatically.
      </p>
    </Panel>
  );
}

function GiftCardPanel() {
  return (
    <Panel className="p-4 sm:p-5">
      <div className="flex items-center gap-2">
        <CreditCard className="w-4 h-4" style={{ color: "var(--v2-teal)" }} />
        <span className="text-[12px] font-black text-[var(--v2-ui-text)]">Gift cards</span>
        <Chip tone="teal" className="ml-auto">
          Active
        </Chip>
      </div>

      <div
        className="mt-4 rounded-xl p-4 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, color-mix(in oklab, var(--v2-teal) 22%, var(--v2-ui-panel-2)), var(--v2-ui-panel-2))",
          border: `1px solid ${TONES.teal.border}`,
        }}
      >
        <div
          className="absolute -right-6 -top-6 w-24 h-24 rounded-full blur-2xl opacity-40"
          style={{ background: "var(--v2-teal)" }}
        />
        <div className="relative">
          <div className="text-[9px] font-black uppercase tracking-[0.2em] text-[var(--v2-ui-muted)]">
            Gift card balance
          </div>
          <div className="mt-1 text-2xl font-black text-[var(--v2-ui-text)]">$150.00</div>
          <div className="mt-2 font-mono text-[10px] tracking-widest text-[var(--v2-ui-muted)]">
            •••• •••• 4821
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {["Sell", "Reload", "Redeem"].map((a) => (
          <div
            key={a}
            className="rounded-md py-1.5 text-center text-[9px] font-black uppercase tracking-wider"
            style={{
              background: TONES.teal.bg,
              border: `1px solid ${TONES.teal.border}`,
              color: TONES.teal.color,
            }}
          >
            {a}
          </div>
        ))}
      </div>
      <p className="mt-3 text-[10px] leading-relaxed text-[var(--v2-ui-muted)]">
        Sell online or at the front desk. Every card keeps its own balance, and redemption writes
        back to the contact record.
      </p>
    </Panel>
  );
}

const ROOM_TILES: { initials: string; name: string; tone: Tone; speaking?: boolean }[] = [
  { initials: "RA", name: "R. Alvarez", tone: "blue", speaking: true },
  { initials: "MC", name: "Maya C.", tone: "accent" },
  { initials: "SB", name: "Scott B.", tone: "green" },
  { initials: "YO", name: "You", tone: "violet" },
];

const ROOM_CONTROLS = [
  { icon: Mic, label: "Mic" },
  { icon: Video, label: "Camera" },
  { icon: MonitorUp, label: "Present" },
  { icon: Circle, label: "Record" },
  { icon: Hand, label: "Raise hand" },
];

function MeetingRoomMock() {
  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: "var(--v2-bg-2)",
        border: "1px solid var(--v2-ui-line)",
        boxShadow: "0 60px 120px -55px rgba(0,0,0,0.95)",
      }}
    >
      {/* ── Meet-style top bar ── */}
      <div
        className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 sm:px-6 py-3"
        style={{
          borderBottom: "1px solid color-mix(in oklab, var(--v2-ui-line) 65%, transparent)",
        }}
      >
        <span className="text-[13px] sm:text-sm font-bold text-[var(--v2-text)]">
          Alvarez trust review
        </span>
        <Chip tone="muted">Room 2</Chip>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <span
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-black"
            style={{
              background: TONES.rose.bg,
              color: TONES.rose.color,
              border: `1px solid ${TONES.rose.border}`,
            }}
          >
            <Circle className="w-2 h-2" /> REC 18:42
          </span>
          <span className="text-[10px] font-bold text-[var(--v2-ui-muted)]">4 in the room</span>
        </div>
      </div>

      {/* ── Stage ── */}
      <div className="p-3 sm:p-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
          {ROOM_TILES.map(({ initials, name, tone, speaking }) => {
            const t = TONES[tone];
            return (
              <div
                key={name}
                className="relative rounded-xl overflow-hidden aspect-[16/10] flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(160deg, color-mix(in oklab, var(--v2-surface) 80%, var(--v2-bg-2)), var(--v2-bg-2))",
                  border: `1px solid ${speaking ? t.border : "color-mix(in oklab, var(--v2-ui-line) 75%, transparent)"}`,
                  boxShadow: speaking
                    ? `0 0 0 1px ${t.border}, 0 0 34px -12px ${t.color}`
                    : undefined,
                }}
              >
                <span
                  className="w-14 h-14 sm:w-[68px] sm:h-[68px] rounded-full flex items-center justify-center text-base sm:text-lg font-black"
                  style={{
                    background: t.bg,
                    color: t.color,
                    border: `1px solid ${t.border}`,
                  }}
                >
                  {initials}
                </span>

                <span
                  className="absolute left-2 bottom-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[9px] font-bold"
                  style={{
                    background: "color-mix(in oklab, var(--v2-bg-2) 80%, transparent)",
                    color: "var(--v2-text)",
                    border: "1px solid color-mix(in oklab, var(--v2-ui-line) 60%, transparent)",
                  }}
                >
                  {name}
                </span>

                <span
                  className="absolute right-2 bottom-2 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{
                    background: "color-mix(in oklab, var(--v2-bg-2) 80%, transparent)",
                    color: "var(--v2-ui-muted)",
                  }}
                >
                  <Mic className="w-2.5 h-2.5" />
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Meet-style control bar ── */}
      <div className="px-3 sm:px-5 pb-4 sm:pb-5">
        <div
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 rounded-2xl px-3 py-2.5"
          style={{
            background: "color-mix(in oklab, var(--v2-ui-panel) 90%, transparent)",
            border: "1px solid var(--v2-ui-line)",
          }}
        >
          {ROOM_CONTROLS.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full"
              title={label}
              style={{
                background: "var(--v2-ui-panel-2)",
                border: "1px solid var(--v2-ui-line)",
                color: "var(--v2-text)",
              }}
            >
              <Icon className="w-4 h-4" />
            </span>
          ))}
          <span
            className="w-px h-6 mx-1"
            style={{ background: "color-mix(in oklab, var(--v2-ui-line) 80%, transparent)" }}
          />
          <span
            className="inline-flex items-center gap-2 px-4 h-10 rounded-full text-[11px] font-black"
            style={{
              background: TONES.rose.color,
              color: "var(--v2-bg-2)",
              boxShadow: `0 0 30px -10px ${TONES.rose.color}`,
            }}
          >
            <PhoneOff className="w-3.5 h-3.5" /> Leave
          </span>
        </div>
      </div>
    </div>
  );
}

const WAVE = [
  8, 14, 22, 12, 28, 18, 34, 24, 16, 30, 20, 12, 26, 36, 18, 10, 24, 32, 14, 20, 28, 12, 18, 26,
];

function ScreenClipCard() {
  return (
    <Panel className="p-4">
      <div className="flex items-center gap-2">
        <Scissors className="w-3.5 h-3.5" style={{ color: "var(--v2-rose)" }} />
        <span className="text-[11px] font-black text-[var(--v2-ui-text)]">Screen Clips</span>
        <Chip tone="rose" className="ml-auto">
          2:14
        </Chip>
      </div>

      <div
        className="mt-3 rounded-lg p-2.5 flex items-center gap-2"
        style={{ background: "var(--v2-ui-bg)", border: "1px solid var(--v2-ui-line)" }}
      >
        <span
          className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
          style={{ background: TONES.rose.bg, color: TONES.rose.color }}
        >
          <Play className="w-3 h-3" />
        </span>
        <div className="flex items-end gap-[2px] h-6 flex-1 min-w-0">
          {WAVE.map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-sm"
              style={{
                height: `${h}px`,
                background: i < 14 ? "var(--v2-rose)" : "var(--v2-ui-line)",
              }}
            />
          ))}
        </div>
      </div>

      <div className="mt-2.5 flex items-center gap-1.5 text-[9px] font-bold text-[var(--v2-ui-muted)]">
        <Link2 className="w-2.5 h-2.5" /> Shared to the matter · viewable without a login
      </div>
    </Panel>
  );
}

function WikiCard() {
  return (
    <Panel className="p-4">
      <div className="flex items-center gap-2">
        <BookOpen className="w-3.5 h-3.5" style={{ color: "var(--v2-blue)" }} />
        <span className="text-[11px] font-black text-[var(--v2-ui-text)]">Wikis</span>
        <Chip tone="blue" className="ml-auto">
          Internal
        </Chip>
      </div>

      <div className="mt-3 space-y-1">
        {[
          ["Onboarding", true],
          ["Trust funding checklist", false],
          ["Intake scripts", false],
          ["Pricing & retainers", false],
        ].map(([label, active]) => (
          <div
            key={String(label)}
            className="px-2 py-1 rounded text-[10px] font-semibold truncate"
            style={
              active
                ? {
                    background: TONES.blue.bg,
                    color: TONES.blue.color,
                    border: `1px solid ${TONES.blue.border}`,
                  }
                : { color: "var(--v2-ui-muted)" }
            }
          >
            {label}
          </div>
        ))}
      </div>
      <p className="mt-2.5 text-[9px] leading-relaxed text-[var(--v2-ui-muted)]">
        The SOP your team actually reads — searchable, versioned, and next to the work.
      </p>
    </Panel>
  );
}

function WhiteboardCard() {
  return (
    <Panel className="p-4">
      <div className="flex items-center gap-2">
        <PenTool className="w-3.5 h-3.5" style={{ color: "var(--v2-violet)" }} />
        <span className="text-[11px] font-black text-[var(--v2-ui-text)]">Whiteboards</span>
        <Chip tone="violet" className="ml-auto">
          Live
        </Chip>
      </div>

      <div
        className="mt-3 rounded-lg p-2.5 relative h-[104px]"
        style={{
          background: "var(--v2-ui-bg)",
          border: "1px solid var(--v2-ui-line)",
          backgroundImage:
            "radial-gradient(color-mix(in oklab, var(--v2-ui-muted) 30%, transparent) 0.5px, transparent 0.5px)",
          backgroundSize: "12px 12px",
        }}
      >
        {[
          { t: "Intake", x: "6%", y: "12%", tone: "accent" as Tone },
          { t: "Consult", x: "42%", y: "44%", tone: "blue" as Tone },
          { t: "Draft", x: "70%", y: "14%", tone: "violet" as Tone },
        ].map((n) => (
          <span
            key={n.t}
            className="absolute px-2 py-1 rounded text-[9px] font-black shadow-lg"
            style={{
              left: n.x,
              top: n.y,
              background: TONES[n.tone].bg,
              color: TONES[n.tone].color,
              border: `1px solid ${TONES[n.tone].border}`,
            }}
          >
            {n.t}
          </span>
        ))}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 200 104"
          fill="none"
        >
          <path
            d="M40 26 L96 52 L150 30"
            stroke="var(--v2-ui-line)"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
        </svg>
      </div>
      <p className="mt-2.5 text-[9px] leading-relaxed text-[var(--v2-ui-muted)]">
        Map the process with the team, then turn the boxes into an actual workflow.
      </p>
    </Panel>
  );
}

export function RewardMeetThink() {
  return (
    <section className="relative py-14 sm:py-20" style={{ background: "var(--v2-bg-2)" }}>
      <div className="absolute inset-0 v2-grid-bg opacity-25 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        {/* 04 Reward */}
        <SectionHead
          eyebrow="04 · Reward it"
          title={
            <>
              Bring them back without{" "}
              <span style={{ color: "var(--v2-amber)" }}>buying them back.</span>
            </>
          }
          intro="Loyalty, rewards, and gift cards are built in — so the second visit doesn't depend on another ad."
        />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
          <LoyaltyCard />
          <GiftCardPanel />
        </div>

        {/* 05 Meet */}
        <div className="mt-16">
          <SectionHead
            eyebrow="05 · Meet in it"
            title={
              <>
                Meet with your clients{" "}
                <span style={{ color: "var(--v2-rose)" }}>right inside Leadli.</span>
              </>
            }
            intro="No separate video subscription, no calendar link to hunt down. Open the matter, open the room, and the recording files itself where the work lives."
          />

          <div className="mt-8">
            <MeetingRoomMock />
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              ["Browser-based", "Nobody installs anything. Guests join from a link."],
              [
                "Records to the record",
                "The clip lands on the contact and the matter automatically.",
              ],
              ["One less subscription", "Drop the standalone video tool you're paying for."],
            ].map(([t, d]) => (
              <div
                key={t}
                className="rounded-xl p-4"
                style={{
                  background: "color-mix(in oklab, var(--v2-surface) 60%, transparent)",
                  border: "1px solid var(--v2-border)",
                }}
              >
                <div className="text-sm font-bold text-[var(--v2-text)]">{t}</div>
                <div className="mt-1 text-xs leading-relaxed text-[var(--v2-muted)]">{d}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 06 Think */}
        <div className="mt-16">
          <SectionHead
            eyebrow="06 · Think in it"
            title={
              <>
                Where the team{" "}
                <span style={{ color: "var(--v2-blue)" }}>actually thinks out loud.</span>
              </>
            }
            intro="Screen recording, internal wikis, and whiteboards — the three things a small team reaches for a separate app to do, now sitting next to the work."
          />
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <ScreenClipCard />
            <WikiCard />
            <WhiteboardCard />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Chip tone="accent">
            <Sparkles className="w-3 h-3" /> All included
          </Chip>
          <span className="text-[12px] font-semibold text-[var(--v2-muted)]">
            Loyalty, gift cards, meeting rooms, screen clips, wikis, and whiteboards — no add-ons,
            no per-seat upsell.
          </span>
        </div>
      </div>
    </section>
  );
}
