import {
  UtensilsCrossed,
  Truck,
  MapPin,
  Clock,
  ShoppingBag,
  Route,
  Wrench,
  CircleDot,
} from "lucide-react";
import { AppWindow, SectionHead, Panel, Chip, Avatar, TONES, type Tone } from "./frame";

type TableState = "open" | "seated" | "reserved" | "dirty";

const TABLE_TONE: Record<TableState, Tone> = {
  open: "muted",
  seated: "green",
  reserved: "amber",
  dirty: "rose",
};

const TABLES: { id: string; state: TableState; seats: number }[] = [
  { id: "T1", state: "seated", seats: 4 },
  { id: "T2", state: "open", seats: 2 },
  { id: "T3", state: "reserved", seats: 4 },
  { id: "T4", state: "dirty", seats: 2 },
  { id: "T5", state: "seated", seats: 6 },
  { id: "T6", state: "open", seats: 4 },
  { id: "T7", state: "reserved", seats: 2 },
  { id: "T8", state: "open", seats: 4 },
  { id: "T9", state: "seated", seats: 2 },
  { id: "T10", state: "open", seats: 6 },
  { id: "T11", state: "dirty", seats: 4 },
  { id: "T12", state: "open", seats: 2 },
];

function RestaurantMock() {
  return (
    <AppWindow title="Leadli — Restaurant ops · Floor plan">
      <div className="p-3 sm:p-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[11px] font-black text-[var(--v2-ui-text)]">Dining room</span>
          <Chip tone="green">6 seated</Chip>
          <span className="ml-auto text-[10px] font-bold text-[var(--v2-ui-muted)]">
            Drag to rearrange
          </span>
        </div>

        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
          {TABLES.map((t) => {
            const tone = TABLE_TONE[t.state];
            return (
              <div
                key={t.id}
                className="rounded-lg py-2.5 text-center"
                style={{
                  background: TONES[tone].bg,
                  border: `1px solid ${TONES[tone].border}`,
                }}
              >
                <div className="text-[11px] font-black" style={{ color: TONES[tone].color }}>
                  {t.id}
                </div>
                <div className="text-[8px] font-bold uppercase tracking-wider text-[var(--v2-ui-muted)]">
                  {t.seats} seats
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {(["open", "seated", "reserved", "dirty"] as TableState[]).map((s) => (
            <span
              key={s}
              className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-[var(--v2-ui-muted)]"
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: TONES[TABLE_TONE[s]].color }}
              />
              {s === "dirty" ? "needs cleaning" : s}
            </span>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div
            className="rounded-lg px-2.5 py-2"
            style={{ background: "var(--v2-ui-panel)", border: "1px solid var(--v2-ui-line)" }}
          >
            <div className="flex items-center gap-1.5">
              <ShoppingBag className="w-3 h-3" style={{ color: "var(--v2-accent)" }} />
              <span className="text-[10px] font-black text-[var(--v2-ui-text)]">
                Online order #1042
              </span>
            </div>
            <div className="mt-1 text-[9px] font-semibold text-[var(--v2-ui-muted)]">
              Pickup 6:40p · 2 items · $48.20 · paid
            </div>
          </div>
          <div
            className="rounded-lg px-2.5 py-2"
            style={{ background: "var(--v2-ui-panel)", border: "1px solid var(--v2-ui-line)" }}
          >
            <div className="flex items-center gap-1.5">
              <Route className="w-3 h-3" style={{ color: "var(--v2-teal)" }} />
              <span className="text-[10px] font-black text-[var(--v2-ui-text)]">Job routed</span>
            </div>
            <div className="mt-1 text-[9px] font-semibold text-[var(--v2-ui-muted)]">
              Delivery → Dana · 1.8 mi · ETA 7:05p
            </div>
          </div>
        </div>
      </div>
    </AppWindow>
  );
}

const LANES: {
  name: string;
  initials: string;
  tone: Tone;
  jobs: { time: string; address: string; type: string; tone: Tone }[];
}[] = [
  {
    name: "Dana R.",
    initials: "DR",
    tone: "green",
    jobs: [
      { time: "8:00–10:00", address: "412 Alder St", type: "Install", tone: "green" },
      { time: "10:30–12:00", address: "88 Harbor Rd", type: "Service", tone: "blue" },
    ],
  },
  {
    name: "Marcus L.",
    initials: "ML",
    tone: "blue",
    jobs: [
      { time: "9:00–11:00", address: "1201 Pine Ave", type: "Estimate", tone: "amber" },
      { time: "1:00–3:00", address: "7 Cedar Ct", type: "Repair", tone: "blue" },
    ],
  },
  {
    name: "Lee P.",
    initials: "LP",
    tone: "violet",
    jobs: [{ time: "11:00–1:00", address: "540 Mill Ln", type: "Install", tone: "green" }],
  },
];

function FieldServiceMock() {
  return (
    <AppWindow title="Leadli — Field services · Dispatch">
      <div className="p-3 sm:p-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[11px] font-black text-[var(--v2-ui-text)]">Today · 3 crews</span>
          <Chip tone="amber">1 unassigned</Chip>
          <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-bold text-[var(--v2-ui-muted)]">
            <MapPin className="w-2.5 h-2.5" /> 14 mi route
          </span>
        </div>

        <div className="space-y-2.5">
          {LANES.map((lane) => (
            <div key={lane.name}>
              <div className="flex items-center gap-1.5 mb-1.5">
                <Avatar label={lane.initials} tone={lane.tone} />
                <span className="text-[10px] font-black text-[var(--v2-ui-text)]">{lane.name}</span>
                <span className="text-[9px] font-bold text-[var(--v2-ui-muted)]">
                  {lane.jobs.length} jobs
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {lane.jobs.map((job) => (
                  <div
                    key={job.address}
                    className="rounded-lg px-2.5 py-2"
                    style={{
                      background: "var(--v2-ui-panel)",
                      border: `1px solid ${TONES[job.tone].border}`,
                    }}
                  >
                    <div className="flex items-center gap-1.5">
                      <Clock
                        className="w-2.5 h-2.5 shrink-0"
                        style={{ color: TONES[job.tone].color }}
                      />
                      <span
                        className="text-[9px] font-black"
                        style={{ color: TONES[job.tone].color }}
                      >
                        {job.time}
                      </span>
                      <span className="ml-auto text-[8px] font-bold uppercase tracking-wider text-[var(--v2-ui-muted)]">
                        {job.type}
                      </span>
                    </div>
                    <div className="mt-1 text-[10px] font-semibold text-[var(--v2-ui-text)] truncate">
                      {job.address}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-3 rounded-lg px-2.5 py-2 flex items-center gap-2"
          style={{ background: TONES.amber.bg, border: `1px solid ${TONES.amber.border}` }}
        >
          <CircleDot className="w-3 h-3 shrink-0" style={{ color: TONES.amber.color }} />
          <span className="text-[9px] font-bold text-[var(--v2-ui-text)]">
            New request from Harbor Rd — route to Marcus, 2.1 mi away
          </span>
        </div>
      </div>
    </AppWindow>
  );
}

export function Industry() {
  return (
    <section className="relative py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHead
          eyebrow="03 · Fit it to your industry"
          title={
            <>
              Not a generic CRM wearing your industry&apos;s name.
              <br />
              <span style={{ color: "var(--v2-accent)" }}>Built for your industry.</span>
            </>
          }
          intro={
            <>
              <span className="block">
                Some businesses sell appointments. Some sell tables, and some sell jobs on a truck
                route. Leadli 2.0 ships operating systems built for the vertical — floor plans,
                online ordering, dispatch, and routing — not a template you have to bend into shape.
              </span>
              <span className="mt-4 block font-bold text-[var(--v2-text)]">
                Whether you sell appointments, tables, jobs on a truck route, or anything else,
                Leadli is your AI-Powered Operating System.
              </span>
            </>
          }
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Chip tone="accent">
                <UtensilsCrossed className="w-3 h-3" /> Restaurants
              </Chip>
              <span className="text-[11px] font-semibold text-[var(--v2-muted)]">
                Tables, orders, and delivery in one place
              </span>
            </div>
            <RestaurantMock />
            <ul className="mt-4 space-y-1.5">
              {[
                "Draw your floor plan and see every table's state at a glance",
                "Online ordering that lands in the same system as the guest record",
                "Delivery and pickup routed to a driver with a live ETA",
                "Reservations, waitlist, and no-show follow-up automated",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[12px] text-[var(--v2-muted)]"
                >
                  <span
                    className="mt-1.5 w-1 h-1 rounded-full shrink-0"
                    style={{ background: "var(--v2-accent)" }}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Chip tone="teal">
                <Truck className="w-3 h-3" /> Field services
              </Chip>
              <span className="text-[11px] font-semibold text-[var(--v2-muted)]">
                Dispatch, routing, and on-site paperwork
              </span>
            </div>
            <FieldServiceMock />
            <ul className="mt-4 space-y-1.5">
              {[
                "Dispatch board with every crew's day in one column",
                "Job routing by distance, skill, and availability",
                "Estimates and invoices signed on the truck, not the desk",
                "Service reminders that bring the customer back next season",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[12px] text-[var(--v2-muted)]"
                >
                  <span
                    className="mt-1.5 w-1 h-1 rounded-full shrink-0"
                    style={{ background: "var(--v2-teal)" }}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Panel className="mt-8 p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span
              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: TONES.violet.bg, color: TONES.violet.color }}
            >
              <Wrench className="w-4 h-4" />
            </span>
            <p className="text-[13px] leading-relaxed text-[var(--v2-muted)]">
              <span className="font-bold text-[var(--v2-text)]">
                And if your vertical isn&apos;t on the list?
              </span>{" "}
              The same building blocks — custom objects, projects, tickets, and workflows — are what
              the vertical packs are made of. We build yours with you.
            </p>
          </div>
        </Panel>
      </div>
    </section>
  );
}
