import { ArrowRight, Check, Clock, Inbox, Phone, Zap } from "lucide-react";
import { ImplementationPromise } from "@/components/home/ImplementationPromise";
import {
  CapabilityLink,
  SectionLabel,
  VerticalCta,
  VerticalFooter,
  VerticalHero,
  VerticalNav,
} from "./VerticalChrome";

/* ── Where the funnel leaks (illustrative shapes, not promises) ── */
const LEAK_ROWS = [
  {
    stage: "Inquiry received",
    count: 100,
    lost: null as string | null,
  },
  {
    stage: "Reached a human",
    count: 62,
    lost: "38 lost — no answer, no callback, no text back",
  },
  {
    stage: "Qualified conversation",
    count: 41,
    lost: "21 lost — one follow-up, then silence",
  },
  {
    stage: "Proposal or scope sent",
    count: 24,
    lost: "17 lost — stalled before anyone asked for the work",
  },
  {
    stage: "Signed engagement",
    count: 17,
    lost: "7 lost — paperwork, delays, cold feet",
  },
];

const INTAKE_ROWS = [
  { name: "Marcus Webb", source: "Google", waiting: "1m", stage: "New", owner: "—" },
  { name: "Priya Raman", source: "Referral", waiting: "4m", stage: "Booked", owner: "SB" },
  { name: "Dana Whitfield", source: "Website", waiting: "12m", stage: "Contacted", owner: "MC" },
  { name: "Owen Brady", source: "LinkedIn", waiting: "26m", stage: "Qualified", owner: "JO" },
  { name: "Lena Ortiz", source: "Webinar", waiting: "1h", stage: "Proposal", owner: "SB" },
];

const AUTOMATIONS = [
  "New inquiry → text and email in under 60 seconds",
  "No reply in 24 hours → call task for the owner",
  "Booked → prep email, calendar hold, brief on the record",
  "Proposal sent → nudge at day 2, day 5, day 9",
  "Signed → onboarding project created automatically",
];

const CAPTURE = [
  {
    slug: "forms-surveys-quizzes",
    name: "Forms, Surveys & Quizzes",
    note: "Intake forms that qualify as they collect — conditional logic, scoring, and answers that land on the contact record.",
  },
  {
    slug: "calendars",
    name: "Calendars & Booking",
    note: "One link that respects real availability, buffers, and intake rules, so a qualified prospect books without a phone tag thread.",
  },
  {
    slug: "web-chat",
    name: "Web Chat",
    note: "A conversation on the page while intent is highest — routed to a person, not a dead inbox.",
  },
  {
    slug: "cloud-phone",
    name: "Cloud Phone System",
    note: "Calls, texts, voicemail, and call tracking in the same record as the form they filled out.",
  },
];

const CONVERT = [
  {
    slug: "crm",
    name: "CRM & Client Management",
    note: "Every inquiry, call, email, and meeting on one record — with the fields your firm actually tracks.",
  },
  {
    slug: "opportunity-pipelines",
    name: "Opportunity Pipelines",
    note: "A stage for every real step between first call and signed scope, so nothing sits in a spreadsheet nobody opens.",
  },
  {
    slug: "automation",
    name: "Automation & Workflows",
    note: "Follow-up that keeps going until a human answers — and stops the moment one does.",
  },
  {
    slug: "contracts",
    name: "Contracts & e-Signatures",
    note: "Proposal, engagement letter, and signature in one flow instead of three tools and a printer.",
  },
  {
    slug: "invoices-estimates",
    name: "Invoices & Estimates",
    note: "Quote, approve, invoice, and collect without re-keying the same numbers into a second system.",
  },
];

const KEEP = [
  {
    slug: "inbox",
    name: "Unified Inbox",
    note: "Email, SMS, chat, and social in one queue, tied to the client it belongs to.",
  },
  {
    slug: "task-management",
    name: "Project Management",
    note: "Delivery work with spaces, folders, custom statuses, and Kanban — next to the client, not in another app.",
  },
  {
    slug: "reviews",
    name: "Reputation & Reviews",
    note: "Ask the happy clients automatically, at the moment they're happiest.",
  },
  {
    slug: "reporting",
    name: "Reporting & Analytics",
    note: "One dashboard for the whole path: source, speed to lead, conversion, and revenue.",
  },
];

const PROFESSIONS = [
  "Management consulting",
  "Financial advisory",
  "Accounting & CPA firms",
  "Marketing & creative agencies",
  "Law firms",
  "IT & managed services",
  "Architecture & engineering",
  "Coaching & training",
  "Executive recruiting",
  "Insurance & benefits",
  "Bookkeeping & fractional CFO",
  "Research & technical consulting",
];

const PHASES = [
  {
    window: "Weeks 1–2",
    title: "Shore up the intake",
    body: "Forms, booking, speed-to-lead, and the follow-up that doesn't quit. This is the closest point to revenue, so it goes first — and it's usually the fastest payback in the whole build.",
  },
  {
    window: "Weeks 3–4",
    title: "Make the pipeline real",
    body: "Stages that match how your firm actually sells, proposals and engagement letters that send and sign themselves, and a record that stops re-asking questions the prospect already answered.",
  },
  {
    window: "Weeks 5–6",
    title: "Turn on the engine",
    body: "Now that the path holds, marketing compounds: campaigns, content, reviews, and reporting that shows which source produced which signed engagement.",
  },
];

function LeakFlow() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
      <div className="space-y-5">
        {LEAK_ROWS.map((row, i) => (
          <div key={row.stage}>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm font-bold text-[#12193b]">{row.stage}</span>
              <span className="text-sm font-black tabular-nums text-[#12193b]">
                {row.count}
                <span className="text-xs font-semibold text-slate-400"> / 100</span>
              </span>
            </div>
            <div className="mt-2 h-2.5 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${row.count}%`,
                  background:
                    i === LEAK_ROWS.length - 1
                      ? "var(--brand-orange)"
                      : "color-mix(in oklab, var(--brand-orange) 55%, #12193b)",
                }}
              />
            </div>
            {row.lost ? (
              <p className="mt-1.5 text-xs font-semibold text-slate-500">{row.lost}</p>
            ) : null}
          </div>
        ))}
      </div>
      <p className="mt-6 pt-5 border-t border-slate-200 text-xs text-slate-500 leading-relaxed">
        Illustrative shapes, not a promise. We measure your actual funnel on the discovery call —
        the drop between "reached a human" and "qualified" is where most professional service firms
        find the money.
      </p>
    </div>
  );
}

function IntakeMock() {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
      <div className="flex items-center gap-2 px-4 h-10 bg-[#12193b]">
        <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        <span className="ml-2 text-[11px] font-bold tracking-wide text-white/70">
          Leadli — Intake · Today
        </span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[var(--brand-orange)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-orange)] animate-pulse" />
          14 new
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5">
        <div className="lg:col-span-3 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[9px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-200">
                <th className="px-4 py-2.5">Name</th>
                <th className="px-2 py-2.5">Source</th>
                <th className="px-2 py-2.5">Waiting</th>
                <th className="px-2 py-2.5">Stage</th>
                <th className="px-4 py-2.5 text-right">Owner</th>
              </tr>
            </thead>
            <tbody>
              {INTAKE_ROWS.map((r) => (
                <tr key={r.name} className="border-b border-slate-100 last:border-b-0">
                  <td className="px-4 py-2.5 text-[12px] font-semibold text-[#12193b] whitespace-nowrap">
                    {r.name}
                  </td>
                  <td className="px-2 py-2.5 text-[11px] font-semibold text-slate-500">
                    {r.source}
                  </td>
                  <td className="px-2 py-2.5">
                    <span
                      className={`text-[11px] font-black tabular-nums ${
                        r.waiting.endsWith("m") ? "text-[var(--brand-orange)]" : "text-slate-400"
                      }`}
                    >
                      {r.waiting}
                    </span>
                  </td>
                  <td className="px-2 py-2.5">
                    <span className="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 whitespace-nowrap">
                      {r.stage}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    {r.owner === "—" ? (
                      <span className="text-[10px] font-bold italic text-slate-400">
                        Unassigned
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#3344b8]/10 text-[#3344b8] text-[10px] font-black">
                        {r.owner}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-2 border-t lg:border-t-0 lg:border-l border-slate-200 bg-[#fcfbf8] p-4">
          <div className="flex items-center gap-1.5 mb-3">
            <Zap className="w-3.5 h-3.5 text-[var(--brand-orange)]" />
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">
              Running right now
            </span>
          </div>
          <ul className="space-y-2.5">
            {AUTOMATIONS.map((a) => (
              <li
                key={a}
                className="flex items-start gap-2 text-[11px] leading-snug text-slate-600"
              >
                <Check className="w-3 h-3 mt-0.5 shrink-0 text-emerald-600" strokeWidth={3} />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function ProfessionalServicesPage({ onOpenDiscovery }: { onOpenDiscovery: () => void }) {
  return (
    <div className="min-h-screen bg-[#fcfbf8] text-slate-900 font-sans selection:bg-amber-200 selection:text-slate-900">
      <VerticalNav onBook={onOpenDiscovery} active="Professional Services" />

      <VerticalHero
        badge="Professional Services"
        title="The work is already coming in."
        accent="The path to the invoice is what's leaking."
        sub="For consultancies, advisory firms, agencies, accountants, and professional service teams that sell expertise. We fix the path from first inquiry to signed engagement first — then wire the marketing and sales tools around it so every dollar you spend lands somewhere."
        onBook={onOpenDiscovery}
        secondary={{ label: "See where it leaks", href: "#leak" }}
        stats={[
          { value: "Minutes", label: "Speed to lead, not days — every inquiry gets a real reply" },
          { value: "Zero", label: "Inquiries that die because one follow-up wasn't enough" },
          { value: "One", label: "Record from first touch to signed engagement" },
        ]}
      />

      {/* ── The doctrine ── */}
      <section className="fl-dark-canvas relative overflow-hidden py-20 sm:py-24 text-white">
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="fl-dark-grid absolute inset-0" />
          <div className="fl-glow absolute -top-24 right-[8%] w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--brand-orange)_45%,transparent),transparent_70%)] blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="fl-rise fl-rise-1 text-4xl sm:text-5xl font-black tracking-tight leading-[1.03]">
                Start closest
                <br />
                to the money.
              </h2>
              <p className="fl-rise fl-rise-2 mt-5 text-base sm:text-lg text-white/70 leading-relaxed">
                Most firms buy marketing first. More traffic into a broken intake just means more
                people you disappoint, faster. We start where revenue is nearest: the inquiry you
                already have, the proposal already sent, the client already interested. Fix that,
                and every marketing dollar after it works harder.
              </p>
              <p className="fl-rise fl-rise-3 mt-4 text-sm text-white/50 leading-relaxed">
                It's also the fastest thing to prove. Intake improvements show up in weeks, not
                quarters.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {[
                {
                  icon: Phone,
                  title: "Answer in minutes",
                  body: "Speed-to-lead automation, missed-call text-back, and instant booking. The first firm to respond usually wins the conversation — it's rarely the cheapest one.",
                },
                {
                  icon: Clock,
                  title: "Follow up until they answer",
                  body: "Multi-channel sequences across text, email, and calls that stop the moment a human replies. No more 'we meant to circle back' pipeline.",
                },
                {
                  icon: Inbox,
                  title: "One record, no re-asking",
                  body: "Every form, call, email, and meeting lands on one contact record. Your team walks into the first call already knowing what the prospect told you.",
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="fl-rise flex gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5 sm:p-6 hover:border-[var(--brand-orange)]/40 transition-colors"
                    style={{ animationDelay: `${0.1 + i * 0.07}s` }}
                  >
                    <div className="w-11 h-11 shrink-0 rounded-xl bg-[var(--brand-orange)]/15 border border-[var(--brand-orange)]/30 text-[var(--brand-orange)] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-lg font-black text-white">{item.title}</div>
                      <p className="mt-1.5 text-sm text-white/65 leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── The leak ── */}
      <section
        id="leak"
        className="relative py-20 sm:py-24 bg-white border-b border-slate-200 overflow-hidden scroll-mt-24"
      >
        <div className="absolute inset-0 -z-10 pointer-events-none fl-light-grid" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <SectionLabel>Where it leaks</SectionLabel>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#12193b] tracking-tight leading-[1.06]">
                A hundred inquiries. Seventeen signed engagements.
              </h2>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
                Nobody loses 83 out of 100 because the work wasn't good. They lose it in the gaps —
                the call that rang twice, the follow-up that never happened, the proposal that sat
                unsigned for eleven days.
              </p>
              <p className="mt-4 text-sm text-slate-500 leading-relaxed">
                The good news: those gaps are mechanical. They're fixable in weeks, and they don't
                require more leads.
              </p>
            </div>
            <div className="lg:col-span-7">
              <LeakFlow />
            </div>
          </div>
        </div>
      </section>

      {/* ── What fixed intake looks like ── */}
      <section className="relative py-20 sm:py-24 bg-[#fcfbf8] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <SectionLabel>What it looks like</SectionLabel>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#12193b] tracking-tight leading-[1.06]">
              Every inquiry has an owner, a clock, and a next step.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
              Not a shared inbox and a sticky note. A queue where the oldest unanswered inquiry is
              visibly the oldest, the follow-up is already running, and the person responsible is
              named.
            </p>
          </div>

          <div className="mt-10">
            <IntakeMock />
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              [
                "Nothing waits on memory",
                "The sequence runs whether or not anyone remembers to check the inbox.",
              ],
              [
                "The handoff is invisible",
                "Whoever picks it up sees the same record, the same notes, the same next step.",
              ],
              [
                "You can see the clock",
                "Waiting time is on the screen, so slow response is a number instead of a feeling.",
              ],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="text-sm font-black text-[#12193b]">{t}</div>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── The rest of the machine ── */}
      <section className="relative py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <SectionLabel>The rest of the machine</SectionLabel>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#12193b] tracking-tight leading-[1.06]">
              Intake is the start. These are the tools that make it compound.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
              Once the path holds, the same platform runs capture, conversion, and delivery. One
              login, one contact record, one bill — instead of six tools that each know a different
              version of the same client.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8">
            <div>
              <div className="flex items-center gap-2 pb-3 border-b-2 border-[#12193b]">
                <span className="text-xs font-black uppercase tracking-[0.16em] text-[#12193b]">
                  Capture
                </span>
              </div>
              {CAPTURE.map((c) => (
                <CapabilityLink
                  key={c.slug}
                  to="/feature/$slug"
                  slug={c.slug}
                  name={c.name}
                  note={c.note}
                />
              ))}
            </div>

            <div>
              <div className="flex items-center gap-2 pb-3 border-b-2 border-[var(--brand-orange)]">
                <span className="text-xs font-black uppercase tracking-[0.16em] text-[var(--brand-orange)]">
                  Convert
                </span>
              </div>
              {CONVERT.map((c) => (
                <CapabilityLink
                  key={c.slug}
                  to="/feature/$slug"
                  slug={c.slug}
                  name={c.name}
                  note={c.note}
                />
              ))}
            </div>

            <div>
              <div className="flex items-center gap-2 pb-3 border-b-2 border-[#3344b8]">
                <span className="text-xs font-black uppercase tracking-[0.16em] text-[#3344b8]">
                  Keep & grow
                </span>
              </div>
              {KEEP.map((c) => (
                <CapabilityLink
                  key={c.slug}
                  to="/feature/$slug"
                  slug={c.slug}
                  name={c.name}
                  note={c.note}
                />
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="/leadli"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#12193b] text-white text-sm font-bold hover:bg-[#202c61] transition-colors"
            >
              See the full platform
              <ArrowRight className="w-4 h-4" />
            </a>
            <span className="text-sm text-slate-500">
              Every tool above is included in the platform — we build and configure it for you.
            </span>
          </div>
        </div>
      </section>

      {/* ── Who it's for ── */}
      <section className="relative py-20 sm:py-24 bg-[#fcfbf8] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <SectionLabel>Who this is for</SectionLabel>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#12193b] tracking-tight leading-[1.06]">
                Firms that sell expertise, not inventory.
              </h2>
              <p className="mt-5 text-base text-slate-600 leading-relaxed">
                The common thread isn't the industry — it's the shape of the sale. A conversation, a
                proposal, a signature, and then weeks of delivery. That shape has the same leaks
                everywhere.
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-slate-200 rounded-2xl overflow-hidden border border-slate-200">
                {PROFESSIONS.map((p) => (
                  <div
                    key={p}
                    className="bg-white px-4 py-3.5 text-sm font-semibold text-[#12193b] flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[var(--brand-orange)] shrink-0" />
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ImplementationPromise
        variant="dark"
        showExperience
        tagline="Powered by the experts at Flying Leap Studio. We build, train, troubleshoot, and implement — so you don't have to."
      />

      {/* ── Where we start ── */}
      <section className="relative py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <SectionLabel>Sequencing</SectionLabel>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#12193b] tracking-tight leading-[1.06]">
              Six weeks, in the order that pays back fastest.
            </h2>
          </div>

          <div className="mt-10 space-y-4">
            {PHASES.map((phase, i) => (
              <div
                key={phase.title}
                className="flex flex-col sm:flex-row gap-4 sm:gap-8 rounded-2xl border border-slate-200 bg-[#fcfbf8] p-6 sm:p-7"
              >
                <div className="sm:w-40 shrink-0">
                  <div className="text-xs font-black uppercase tracking-[0.16em] text-[var(--brand-orange)]">
                    {phase.window}
                  </div>
                  <div className="mt-1 text-3xl font-black text-slate-200 tabular-nums">
                    0{i + 1}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#12193b]">{phase.title}</h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {phase.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-slate-500">
            After the build, you choose how much of it we keep running: hourly when you need us, or
            a monthly retainer where we stay on the team.
          </p>
        </div>
      </section>

      <VerticalCta
        onBook={onOpenDiscovery}
        title="Bring us your intake. We'll show you where it leaks."
        body="Thirty minutes, no pitch deck. We'll walk the path from first inquiry to signed engagement, name the two or three gaps costing you the most, and tell you honestly whether we're the right team to fix them."
      />

      <VerticalFooter onBook={onOpenDiscovery} />
    </div>
  );
}
