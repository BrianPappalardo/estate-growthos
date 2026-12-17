import {
  Search,
  Pin,
  Clock,
  LayoutDashboard,
  ListChecks,
  Ticket,
  Users,
  CalendarCheck,
  CreditCard,
  Globe,
  Dog,
  Home,
  Scale,
  Briefcase,
  Plus,
  ArrowUpRight,
} from "lucide-react";
import { AppWindow, Rail, RailItem, RailLabel, SectionHead, Chip, TONES, type Tone } from "./frame";

const OBJECTS: {
  name: string;
  who: string;
  tone: Tone;
  icon: typeof Dog;
  fields: [string, string][];
}[] = [
  {
    name: "Pets",
    who: "Veterinary clinic",
    tone: "teal",
    icon: Dog,
    fields: [
      ["Patient", "Bella · Golden retriever"],
      ["Owner", "Dana Whitfield"],
      ["Next vaccine", "Mar 14"],
      ["Weight", "62 lb"],
    ],
  },
  {
    name: "Properties",
    who: "Real estate",
    tone: "blue",
    icon: Home,
    fields: [
      ["Address", "412 Alder St"],
      ["List price", "$684,000"],
      ["Beds / baths", "4 / 2.5"],
      ["Status", "Active · 12 days"],
    ],
  },
  {
    name: "Matters",
    who: "Estate planning",
    tone: "accent",
    icon: Scale,
    fields: [
      ["Matter", "Revocable trust"],
      ["Clients", "R. & M. Alvarez"],
      ["Signing", "Feb 2 · 10:00a"],
      ["Stage", "Docs drafted"],
    ],
  },
  {
    name: "Retainers",
    who: "Consulting",
    tone: "violet",
    icon: Briefcase,
    fields: [
      ["Retainer", "$6,500 / mo"],
      ["Hours used", "18 of 40"],
      ["Renews", "Mar 1"],
      ["Owner", "Priya S."],
    ],
  },
];

function SidebarMock() {
  return (
    <AppWindow
      title="Leadli — Workspace"
      rail={
        <Rail>
          <div
            className="flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px]"
            style={{
              background: "var(--v2-ui-bg)",
              border: "1px solid var(--v2-ui-line)",
              color: "var(--v2-ui-muted)",
            }}
          >
            <Search className="w-3 h-3 shrink-0" />
            <span className="truncate">Search anything</span>
            <span className="ml-auto text-[9px] font-bold opacity-60">⌘K</span>
          </div>

          <div>
            <RailLabel>
              <span className="inline-flex items-center gap-1">
                <Pin className="w-2.5 h-2.5" /> Pinned
              </span>
            </RailLabel>
            <RailItem active>
              <LayoutDashboard className="w-3 h-3 shrink-0" /> Pipeline
            </RailItem>
            <RailItem>
              <ListChecks className="w-3 h-3 shrink-0" /> Today&apos;s tasks
            </RailItem>
            <RailItem>
              <Ticket className="w-3 h-3 shrink-0" /> Tickets
            </RailItem>
          </div>

          <div>
            <RailLabel>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-2.5 h-2.5" /> Recent
              </span>
            </RailLabel>
            <RailItem>Maya Chen</RailItem>
            <RailItem>Trust funding</RailItem>
            <RailItem>Q4 campaign</RailItem>
          </div>

          <div>
            <RailLabel>Navigate</RailLabel>
            <RailItem>
              <Users className="w-3 h-3 shrink-0" /> Contacts
            </RailItem>
            <RailItem>
              <CalendarCheck className="w-3 h-3 shrink-0" /> Calendars
            </RailItem>
            <RailItem>
              <CreditCard className="w-3 h-3 shrink-0" /> Payments
            </RailItem>
            <RailItem>
              <Globe className="w-3 h-3 shrink-0" /> Sites
            </RailItem>
          </div>
        </Rail>
      }
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-black uppercase tracking-[0.16em] text-[var(--v2-ui-muted)]">
              Pinned
            </div>
            <div className="text-sm font-bold text-[var(--v2-ui-text)]">
              Your morning, in one view
            </div>
          </div>
          <Chip tone="green">Live</Chip>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            { v: "12", l: "New leads", tone: "blue" as Tone },
            { v: "4", l: "Tasks due", tone: "amber" as Tone },
            { v: "2", l: "SLA at risk", tone: "rose" as Tone },
          ].map((s) => (
            <div
              key={s.l}
              className="rounded-lg px-2.5 py-2"
              style={{
                background: "var(--v2-ui-panel)",
                border: `1px solid ${TONES[s.tone].border}`,
              }}
            >
              <div className="text-lg font-black" style={{ color: TONES[s.tone].color }}>
                {s.v}
              </div>
              <div className="text-[9px] font-bold uppercase tracking-wider text-[var(--v2-ui-muted)]">
                {s.l}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 space-y-1.5">
          {[
            ["Maya Chen", "8 visits · Tier 1", "accent" as Tone],
            ["James Okonkwo", "Form submitted", "green" as Tone],
            ["Trust funding — Alvarez", "Docs out for signature", "violet" as Tone],
          ].map(([name, meta, tone]) => (
            <div
              key={name}
              className="flex items-center gap-2 px-2.5 py-2 rounded-lg"
              style={{ background: "var(--v2-ui-panel)", border: "1px solid var(--v2-ui-line)" }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: TONES[tone as Tone].color }}
              />
              <span className="text-[11px] font-semibold text-[var(--v2-ui-text)] truncate">
                {name}
              </span>
              <span className="ml-auto text-[10px] text-[var(--v2-ui-muted)] truncate">{meta}</span>
            </div>
          ))}
        </div>
      </div>
    </AppWindow>
  );
}

export function Customize() {
  return (
    <section id="customize" className="relative py-14 sm:py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHead
          eyebrow="01 · Customize it"
          title={
            <>
              Your business isn&apos;t standard.
              <br />
              <span style={{ color: "var(--v2-accent)" }}>
                Your system shouldn&apos;t be either.
              </span>
            </>
          }
          intro={
            <>
              <strong className="font-bold text-[var(--v2-text)]">Customize everything.</strong>{" "}
              From the sidebar navigation to the types of information you store in your CRM, Leadli
              can handle everything you throw at it.
            </>
          }
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-3">
              <Chip tone="accent">New sidebar</Chip>
              <span className="text-[11px] font-semibold text-[var(--v2-muted)]">
                Pins, recents, and a search that finds anything
              </span>
            </div>
            <SidebarMock />
          </div>

          <div className="lg:col-span-5 space-y-3">
            {[
              {
                t: "Pin what you live in",
                d: "Your pipeline, today's tasks, the ticket queue — pinned to the top instead of buried three menus deep.",
              },
              {
                t: "Recents that actually help",
                d: "The last contact, matter, or campaign you opened is right there when you come back.",
              },
              {
                t: "One search for everything",
                d: "Contacts, opportunities, tasks, tickets, invoices, and docs — one box, one keystroke.",
              },
            ].map((item) => (
              <div
                key={item.t}
                className="rounded-xl p-4"
                style={{
                  background: "color-mix(in oklab, var(--v2-surface) 60%, transparent)",
                  border: "1px solid var(--v2-border)",
                }}
              >
                <div className="text-sm font-bold text-[var(--v2-text)]">{item.t}</div>
                <div className="mt-1 text-xs leading-relaxed text-[var(--v2-muted)]">{item.d}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Custom objects */}
        <div className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Chip tone="violet">Custom objects</Chip>
                <span className="text-[11px] font-semibold text-[var(--v2-muted)]">
                  Build the CRM around your business
                </span>
              </div>
              <h3 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-[var(--v2-text)]">
                If you track it, Leadli can hold it.
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[var(--v2-muted)] max-w-2xl leading-relaxed">
                Contacts and opportunities are the floor, not the ceiling. Add your own objects,
                your own fields, and your own relationships — then use them in pipelines, workflows,
                smart lists, and reports exactly like the built-in ones.
              </p>
            </div>
            <div
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-[11px] font-bold"
              style={{
                color: "var(--v2-violet)",
                background: TONES.violet.bg,
                border: `1px solid ${TONES.violet.border}`,
              }}
            >
              <Plus className="w-3.5 h-3.5" /> Unlimited custom objects
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {OBJECTS.map((obj) => {
              const t = TONES[obj.tone];
              const Icon = obj.icon;
              return (
                <div
                  key={obj.name}
                  className="rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-1"
                  style={{
                    background: "var(--v2-ui-bg)",
                    border: `1px solid ${t.border}`,
                    boxShadow: "0 24px 60px -40px rgba(0,0,0,0.9)",
                  }}
                >
                  <div
                    className="px-4 py-3 flex items-center gap-2.5"
                    style={{ background: t.bg, borderBottom: `1px solid ${t.border}` }}
                  >
                    <span
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: "var(--v2-ui-bg)", color: t.color }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-black text-[var(--v2-ui-text)] truncate">
                        {obj.name}
                      </div>
                      <div
                        className="text-[9px] font-bold uppercase tracking-wider"
                        style={{ color: t.color }}
                      >
                        {obj.who}
                      </div>
                    </div>
                  </div>
                  <dl className="p-3.5 space-y-2">
                    {obj.fields.map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-[9px] font-bold uppercase tracking-wider text-[var(--v2-ui-muted)]">
                          {label}
                        </dt>
                        <dd className="text-[11px] font-semibold text-[var(--v2-ui-text)] truncate">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div
                    className="px-3.5 py-2 flex items-center justify-between text-[10px] font-bold"
                    style={{
                      borderTop: "1px solid var(--v2-ui-line)",
                      color: "var(--v2-ui-muted)",
                    }}
                  >
                    <span>Custom object</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
