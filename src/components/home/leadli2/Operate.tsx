import {
  Layers,
  Folder,
  ListChecks,
  Plus,
  MoreHorizontal,
  Clock,
  Ticket,
  ShieldCheck,
  AlertTriangle,
  CalendarClock,
} from "lucide-react";
import {
  AppWindow,
  Rail,
  RailItem,
  RailLabel,
  SectionHead,
  Panel,
  Chip,
  Avatar,
  TONES,
  type Tone,
} from "./frame";

type Card = {
  title: string;
  who: string;
  tone: Tone;
  date: string;
  subs?: number;
};

const COLUMNS: { name: string; tone: Tone; cards: Card[] }[] = [
  {
    name: "Not started",
    tone: "muted",
    cards: [
      { title: "Draft trust funding letter", who: "PS", tone: "violet", date: "Feb 4", subs: 2 },
      { title: "Collect signed engagement letter", who: "JO", tone: "blue", date: "Feb 5" },
    ],
  },
  {
    name: "Active",
    tone: "amber",
    cards: [
      { title: "Prepare Schedule A inventory", who: "MC", tone: "accent", date: "Feb 2", subs: 3 },
      { title: "Review deed transfer", who: "SB", tone: "green", date: "Feb 3" },
    ],
  },
  {
    name: "Done",
    tone: "green",
    cards: [{ title: "Conflict check cleared", who: "MC", tone: "accent", date: "Jan 29" }],
  },
];

function ProjectsMock() {
  return (
    <AppWindow
      title="Leadli — Tasks · Delivery space"
      rail={
        <Rail>
          <div>
            <RailLabel>Spaces</RailLabel>
            <RailItem active>
              <Layers className="w-3 h-3 shrink-0" /> Delivery
            </RailItem>
            <div className="pl-4 space-y-0.5 mt-1">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded text-[10px] font-semibold text-[var(--v2-ui-text)]">
                <Folder className="w-2.5 h-2.5 shrink-0 opacity-70" /> Alvarez trust
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded text-[10px] font-semibold text-[var(--v2-ui-muted)]">
                <ListChecks className="w-2.5 h-2.5 shrink-0 opacity-70" /> Northshore onboarding
              </div>
            </div>
            <RailItem>
              <Layers className="w-3 h-3 shrink-0" /> Marketing
            </RailItem>
            <div className="pl-4 mt-1">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded text-[10px] font-semibold text-[var(--v2-ui-muted)]">
                <ListChecks className="w-2.5 h-2.5 shrink-0 opacity-70" /> Q4 campaign
              </div>
            </div>
          </div>
          <div>
            <RailLabel>Private</RailLabel>
            <RailItem>Internal ops</RailItem>
          </div>
        </Rail>
      }
      toolbar={
        <div
          className="flex items-center gap-2 px-4 py-2.5"
          style={{ borderBottom: "1px solid var(--v2-ui-line)" }}
        >
          <span className="text-[12px] font-black text-[var(--v2-ui-text)]">Alvarez trust</span>
          <Chip tone="accent">Kanban</Chip>
          <span className="ml-auto text-[10px] font-semibold text-[var(--v2-ui-muted)]">
            Group by status
          </span>
        </div>
      }
    >
      <div className="p-3 sm:p-4 grid grid-cols-3 gap-2 sm:gap-3">
        {COLUMNS.map((col) => (
          <div key={col.name} className="min-w-0">
            <div className="flex items-center gap-1.5 mb-2 px-0.5">
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: TONES[col.tone].color }}
              />
              <span className="text-[10px] font-black uppercase tracking-wider text-[var(--v2-ui-muted)] truncate">
                {col.name}
              </span>
              <span className="text-[10px] font-bold text-[var(--v2-ui-muted)] opacity-60">
                {col.cards.length}
              </span>
            </div>
            <div className="space-y-2">
              {col.cards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-lg p-2.5"
                  style={{
                    background: "var(--v2-ui-panel)",
                    border: "1px solid var(--v2-ui-line)",
                  }}
                >
                  <div className="text-[11px] font-semibold leading-snug text-[var(--v2-ui-text)]">
                    {card.title}
                  </div>
                  <div className="mt-2 flex items-center gap-1.5">
                    <Avatar label={card.who} tone={card.tone} />
                    <span className="text-[9px] font-semibold text-[var(--v2-ui-muted)]">
                      {card.date}
                    </span>
                    {card.subs ? (
                      <span className="ml-auto inline-flex items-center gap-0.5 text-[9px] font-bold text-[var(--v2-ui-muted)]">
                        <ListChecks className="w-2.5 h-2.5" />
                        {card.subs}
                      </span>
                    ) : null}
                  </div>
                </div>
              ))}
              <div
                className="flex items-center justify-center gap-1 py-1.5 rounded-lg text-[10px] font-bold"
                style={{ border: "1px dashed var(--v2-ui-line)", color: "var(--v2-ui-muted)" }}
              >
                <Plus className="w-2.5 h-2.5" /> Add task
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppWindow>
  );
}

const TICKETS: {
  id: string;
  subject: string;
  status: string;
  statusTone: Tone;
  priority: string;
  priorityTone: Tone;
  who: string;
  sla: string;
  slaTone: Tone;
}[] = [
  {
    id: "#1042",
    subject: "Trust account statement request",
    status: "Open",
    statusTone: "blue",
    priority: "High",
    priorityTone: "amber",
    who: "DW",
    sla: "42m left",
    slaTone: "green",
  },
  {
    id: "#1041",
    subject: "Invoice question — February",
    status: "Waiting on customer",
    statusTone: "violet",
    priority: "Normal",
    priorityTone: "muted",
    who: "SB",
    sla: "Paused",
    slaTone: "muted",
  },
  {
    id: "#1040",
    subject: "Portal login not working",
    status: "Open",
    statusTone: "blue",
    priority: "Urgent",
    priorityTone: "rose",
    who: "—",
    sla: "8m left",
    slaTone: "rose",
  },
  {
    id: "#1039",
    subject: "Reschedule signing appointment",
    status: "Resolved",
    statusTone: "green",
    priority: "Low",
    priorityTone: "muted",
    who: "EV",
    sla: "Met",
    slaTone: "green",
  },
];

function TicketingMock() {
  return (
    <AppWindow
      title="Leadli — Tickets"
      toolbar={
        <div
          className="flex items-center gap-2 px-3 py-2 overflow-x-auto"
          style={{ borderBottom: "1px solid var(--v2-ui-line)" }}
        >
          {[
            { v: "12", l: "Open", tone: "blue" as Tone },
            { v: "3", l: "Unassigned", tone: "amber" as Tone },
            { v: "1", l: "SLA at risk", tone: "rose" as Tone },
            { v: "6h", l: "Median reply", tone: "green" as Tone },
          ].map((m) => (
            <div
              key={m.l}
              className="rounded-md px-2 py-1 shrink-0"
              style={{ background: TONES[m.tone].bg, border: `1px solid ${TONES[m.tone].border}` }}
            >
              <span className="text-[11px] font-black" style={{ color: TONES[m.tone].color }}>
                {m.v}
              </span>
              <span className="ml-1 text-[9px] font-bold uppercase tracking-wider text-[var(--v2-ui-muted)]">
                {m.l}
              </span>
            </div>
          ))}
        </div>
      }
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr
              className="text-[9px] font-black uppercase tracking-wider text-[var(--v2-ui-muted)]"
              style={{ borderBottom: "1px solid var(--v2-ui-line)" }}
            >
              <th className="px-3 py-2">Ticket</th>
              <th className="px-2 py-2">Status</th>
              <th className="px-2 py-2">Priority</th>
              <th className="px-2 py-2">Owner</th>
              <th className="px-3 py-2 text-right">SLA</th>
            </tr>
          </thead>
          <tbody>
            {TICKETS.map((t) => (
              <tr key={t.id} style={{ borderBottom: "1px solid var(--v2-ui-line)" }}>
                <td className="px-3 py-2.5">
                  <div className="text-[11px] font-semibold text-[var(--v2-ui-text)] truncate max-w-[190px]">
                    {t.subject}
                  </div>
                  <div className="text-[9px] font-bold text-[var(--v2-ui-muted)]">{t.id}</div>
                </td>
                <td className="px-2 py-2.5">
                  <Chip tone={t.statusTone}>{t.status}</Chip>
                </td>
                <td className="px-2 py-2.5">
                  <Chip tone={t.priorityTone}>{t.priority}</Chip>
                </td>
                <td className="px-2 py-2.5">
                  {t.who === "—" ? (
                    <span className="text-[10px] font-bold text-[var(--v2-ui-muted)] italic">
                      Unassigned
                    </span>
                  ) : (
                    <Avatar label={t.who} tone="blue" />
                  )}
                </td>
                <td className="px-3 py-2.5 text-right">
                  <span
                    className="text-[10px] font-black whitespace-nowrap"
                    style={{ color: TONES[t.slaTone].color }}
                  >
                    {t.sla}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div
        className="px-3 py-2 flex items-center gap-2 text-[10px] font-semibold"
        style={{ borderTop: "1px solid var(--v2-ui-line)", color: "var(--v2-ui-muted)" }}
      >
        <AlertTriangle className="w-3 h-3" style={{ color: "var(--v2-rose)" }} />
        #1040 is 8 minutes from breaching its first-reply target
      </div>
    </AppWindow>
  );
}

function SlaMock() {
  return (
    <Panel className="p-4 sm:p-5 h-full">
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-4 h-4" style={{ color: "var(--v2-green)" }} />
        <span className="text-[12px] font-black text-[var(--v2-ui-text)]">Support SLA</span>
        <Chip tone="green" className="ml-auto">
          All tickets
        </Chip>
      </div>

      <div className="mt-4 space-y-2">
        {[
          ["First reply", "1 hour", "green" as Tone],
          ["Next reply", "4 hours", "amber" as Tone],
          ["Resolution", "24 hours", "blue" as Tone],
        ].map(([label, value, tone]) => (
          <div
            key={label}
            className="flex items-center justify-between rounded-lg px-2.5 py-2"
            style={{ background: "var(--v2-ui-bg)", border: "1px solid var(--v2-ui-line)" }}
          >
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--v2-ui-muted)]">
              {label}
            </span>
            <span className="text-[11px] font-black" style={{ color: TONES[tone as Tone].color }}>
              {value}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4">
        <div className="flex items-center gap-1.5 mb-1.5">
          <CalendarClock className="w-3 h-3 text-[var(--v2-ui-muted)]" />
          <span className="text-[9px] font-black uppercase tracking-wider text-[var(--v2-ui-muted)]">
            Business hours
          </span>
        </div>
        <div className="grid grid-cols-5 gap-1">
          {["M", "T", "W", "T", "F"].map((d, i) => (
            <div
              key={`${d}-${i}`}
              className="rounded-md py-1.5 text-center"
              style={{ background: TONES.green.bg, border: `1px solid ${TONES.green.border}` }}
            >
              <div className="text-[9px] font-black" style={{ color: TONES.green.color }}>
                {d}
              </div>
              <div className="text-[8px] font-bold text-[var(--v2-ui-muted)]">8–5:30</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 space-y-1.5">
        <div className="flex items-center justify-between text-[10px]">
          <span className="font-bold text-[var(--v2-ui-muted)]">Pause when</span>
          <Chip tone="violet">Waiting on customer</Chip>
        </div>
        <div className="flex items-center justify-between text-[10px]">
          <span className="font-bold text-[var(--v2-ui-muted)]">Warn at</span>
          <span className="font-black text-[var(--v2-ui-text)]">80% of target</span>
        </div>
        <div className="flex items-center justify-between text-[10px]">
          <span className="font-bold text-[var(--v2-ui-muted)]">Escalate to</span>
          <span className="font-black text-[var(--v2-ui-text)]">Owner, then manager</span>
        </div>
      </div>

      <div
        className="mt-4 rounded-lg px-2.5 py-2 text-[10px] leading-relaxed"
        style={{
          background: TONES.amber.bg,
          border: `1px solid ${TONES.amber.border}`,
          color: "var(--v2-ui-text)",
        }}
      >
        Urgent tickets get their own policy — 15-minute first reply, 4-hour resolution.
      </div>
    </Panel>
  );
}

export function Operate() {
  return (
    <section className="relative py-14 sm:py-20" style={{ background: "var(--v2-bg-2)" }}>
      <div className="absolute inset-0 v2-grid-bg opacity-25 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <SectionHead
          eyebrow="02 · Run it"
          title={
            <>
              The work after the sale is{" "}
              <span style={{ color: "var(--v2-accent)" }}>still the business.</span>
            </>
          }
          intro="Most systems stop at the signed engagement letter. Leadli 2.0 picks it up from there — projects, tickets, and service targets, all sitting on the same contact record the work belongs to."
        />

        <div className="mt-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Chip tone="accent">Projects</Chip>
            <span className="text-[11px] font-semibold text-[var(--v2-muted)]">
              Spaces → folders → lists → tasks → subtasks
            </span>
          </div>
          <ProjectsMock />
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              ["Custom statuses", "Model your process, not someone else's"],
              ["Custom fields", "Capture what your team actually needs"],
              ["Kanban + list", "Where work is stuck, or every detail at once"],
              ["Private spaces", "Sensitive work, shared by name only"],
            ].map(([t, d]) => (
              <div
                key={t}
                className="rounded-xl p-3.5"
                style={{
                  background: "color-mix(in oklab, var(--v2-surface) 60%, transparent)",
                  border: "1px solid var(--v2-border)",
                }}
              >
                <div className="text-[12px] font-bold text-[var(--v2-text)]">{t}</div>
                <div className="mt-1 text-[11px] leading-relaxed text-[var(--v2-muted)]">{d}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Chip tone="blue">
                <Ticket className="w-3 h-3" /> Ticketing
              </Chip>
              <span className="text-[11px] font-semibold text-[var(--v2-muted)]">
                Receive → assign → respond → resolve
              </span>
            </div>
            <TicketingMock />
          </div>

          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Chip tone="green">
                <Clock className="w-3 h-3" /> SLAs
              </Chip>
              <span className="text-[11px] font-semibold text-[var(--v2-muted)]">
                Promises you can actually keep
              </span>
            </div>
            <SlaMock />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            [
              "Email becomes a ticket",
              "A customer writes in and the request lands in the queue, tied to their contact record.",
            ],
            [
              "Workflows do the routing",
              "Assign by category, notify on a customer reply, escalate when an SLA is about to break.",
            ],
            [
              "AI reads it for you",
              "Summarize a long thread, draft the reply, and pull the answer from your knowledge base.",
            ],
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
    </section>
  );
}
