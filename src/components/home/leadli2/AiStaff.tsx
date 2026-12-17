import {
  MessageSquare,
  Bot,
  Blocks,
  MessagesSquare,
  PhoneCall,
  PenLine,
  Palette,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { SectionHead, Panel, Chip, TONES, type Tone } from "./frame";

const ROLES: {
  name: string;
  replaces: string;
  does: string;
  tone: Tone;
  icon: typeof Bot;
}[] = [
  {
    name: "Ask AI",
    replaces: "ChatGPT or Claude",
    does: "Ask a question in plain English and get an answer built from your own contacts, tasks, tickets, and revenue — not the internet.",
    tone: "accent",
    icon: MessageSquare,
  },
  {
    name: "Managed Agents",
    replaces: "The task nobody owns",
    does: "Give an agent a job and a trigger. It works the queue, drafts the output, and hands you the finished thing to approve.",
    tone: "violet",
    icon: Bot,
  },
  {
    name: "AI Studio",
    replaces: "App builders and agent platforms",
    does: "Build internal tools, agents, and mini-apps on top of your data without writing code or hiring a developer.",
    tone: "blue",
    icon: Blocks,
  },
  {
    name: "Conversation AI",
    replaces: "The chatbot you never finished setting up",
    does: "Two-way SMS and web chat that answers real questions, qualifies, and books the appointment — then hands off to a human.",
    tone: "teal",
    icon: MessagesSquare,
  },
  {
    name: "Voice AI",
    replaces: "The answering service",
    does: "Answers the phone after hours, handles the intake questions, and puts a booked appointment on the calendar before you wake up.",
    tone: "green",
    icon: PhoneCall,
  },
  {
    name: "Content AI",
    replaces: "The copywriter retainer",
    does: "Drafts social posts, blog copy, emails, and follow-ups in your voice, using what's actually happening in your business.",
    tone: "amber",
    icon: PenLine,
  },
  {
    name: "Creator Studio",
    replaces: "Canva",
    does: "Design the post, the ad, and the one-pager inside the platform — then reuse the creative across every channel.",
    tone: "rose",
    icon: Palette,
  },
];

const DAY: { time: string; who: string; what: string; tone: Tone }[] = [
  {
    time: "6:58a",
    who: "Voice AI",
    what: "Answers a call before you open, qualifies the matter, books a 10:00a consult.",
    tone: "green",
  },
  {
    time: "7:15a",
    who: "Conversation AI",
    what: "Texts yesterday's no-show with two new times and gets a yes.",
    tone: "teal",
  },
  {
    time: "8:00a",
    who: "Managed Agent",
    what: "Drafts the trust funding letter for the Alvarez matter and puts it in your queue.",
    tone: "violet",
  },
  {
    time: "9:30a",
    who: "Ask AI",
    what: "Reads 40 new leads and tells you which three are worth a call today.",
    tone: "accent",
  },
  {
    time: "11:00a",
    who: "Content AI",
    what: "Writes this week's posts from the questions clients actually asked.",
    tone: "amber",
  },
  {
    time: "2:00p",
    who: "Creator Studio",
    what: "Turns the best post into three ad variations, sized for each channel.",
    tone: "rose",
  },
  {
    time: "4:30p",
    who: "Conversation AI",
    what: "Follows up on the two engagement letters still sitting unsigned.",
    tone: "teal",
  },
];

export function AiStaff({ onOpenDiscovery }: { onOpenDiscovery: () => void }) {
  return (
    <section className="relative py-14 sm:py-20 overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[620px] h-[260px] rounded-full blur-3xl pointer-events-none v2-drift"
        style={{ background: "var(--v2-violet)", opacity: 0.07 }}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <SectionHead
          eyebrow="07 · Staff it with AI"
          title={
            <>
              Not a chatbot. <span style={{ color: "var(--v2-violet)" }}>An AI Employee.</span>
            </>
          }
          intro="Seven AI roles, each doing a job you're currently paying a subscription — or a person — to do. They work inside the same records your team works in, so nothing has to be copied, pasted, or explained twice."
        />

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ROLES.map((role) => {
            const t = TONES[role.tone];
            const Icon = role.icon;
            return (
              <div
                key={role.name}
                className="rounded-2xl p-4 sm:p-5 transition-transform duration-300 hover:-translate-y-1"
                style={{
                  background: "color-mix(in oklab, var(--v2-surface) 70%, transparent)",
                  border: `1px solid ${t.border}`,
                }}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: t.bg, color: t.color }}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-[13px] font-black text-[var(--v2-text)]">{role.name}</span>
                </div>
                <div
                  className="mt-3 text-[9px] font-black uppercase tracking-[0.14em]"
                  style={{ color: t.color }}
                >
                  Replaces {role.replaces}
                </div>
                <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--v2-muted)]">
                  {role.does}
                </p>
              </div>
            );
          })}
        </div>

        {/* Flat-rate AI bar */}
        <div
          className="mt-4 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5"
          style={{
            background: "color-mix(in oklab, var(--v2-accent) 9%, var(--v2-surface))",
            border: "1px solid color-mix(in oklab, var(--v2-accent) 38%, transparent)",
          }}
        >
          <div className="flex items-start gap-3 flex-1">
            <span
              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
              style={{
                background: "color-mix(in oklab, var(--v2-accent) 18%, transparent)",
                color: "var(--v2-accent)",
              }}
            >
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <div className="text-[13px] font-black text-[var(--v2-text)]">
                All seven, usage included
              </div>
              <p className="mt-1 text-[12px] leading-relaxed text-[var(--v2-muted)]">
                Every account comes with generous AI usage — enough to keep all seven working. Power
                users can upgrade affordably from{" "}
                <span className="font-black text-[var(--v2-text)]">$40/mo</span> per workspace, not
                per seat.
              </p>
            </div>
          </div>
          <button
            onClick={onOpenDiscovery}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-[12px] font-black cursor-pointer transition-transform hover:scale-[1.03]"
            style={{ background: "var(--v2-accent)", color: "#1a1206" }}
          >
            Talk it through <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Day in the life */}
        <div className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--v2-text)]">
                A Tuesday you didn&apos;t have to run.
              </h3>
              <p className="mt-2 text-sm text-[var(--v2-muted)] max-w-2xl leading-relaxed">
                Same records, same calendar, same inbox. The difference is who&apos;s doing the work
                while you&apos;re in a consult.
              </p>
            </div>
            <Chip tone="violet">One workspace</Chip>
          </div>

          <Panel className="mt-6 p-4 sm:p-6">
            <ol className="relative space-y-3.5">
              <span
                className="absolute left-[46px] top-2 bottom-2 w-px hidden sm:block"
                style={{ background: "var(--v2-ui-line)" }}
              />
              {DAY.map((item) => (
                <li key={item.time} className="relative flex items-start gap-3 sm:gap-4">
                  <span className="w-[38px] shrink-0 text-[10px] font-black text-[var(--v2-ui-muted)] pt-0.5">
                    {item.time}
                  </span>
                  <span
                    className="hidden sm:block w-2.5 h-2.5 rounded-full mt-1 shrink-0 relative z-10"
                    style={{
                      background: TONES[item.tone].color,
                      boxShadow: "0 0 0 3px var(--v2-ui-panel)",
                    }}
                  />
                  <div className="min-w-0">
                    <span
                      className="text-[10px] font-black uppercase tracking-wider"
                      style={{ color: TONES[item.tone].color }}
                    >
                      {item.who}
                    </span>
                    <p className="text-[12px] sm:text-[13px] leading-relaxed text-[var(--v2-text)]">
                      {item.what}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Panel>

          <p className="mt-5 text-center text-sm sm:text-base font-bold text-[var(--v2-text)]">
            You&apos;re not buying a chatbot. You&apos;re adding headcount that never calls in sick.
          </p>
        </div>
      </div>
    </section>
  );
}
