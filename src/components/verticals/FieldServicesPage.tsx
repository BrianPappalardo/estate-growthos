import { ArrowRight, Check, Star } from "lucide-react";
import { ImplementationPromise } from "@/components/home/ImplementationPromise";
import {
  CapabilityLink,
  SectionLabel,
  VerticalCta,
  VerticalFooter,
  VerticalHero,
  VerticalNav,
} from "./VerticalChrome";
import { DispatchMock, Lifecycle, PhoneMock } from "./FieldServicesMockups";
import { FieldServicesStack } from "./FieldServicesStack";
import { SETUP, TRADES } from "./field-services-data";

export function FieldServicesPage({ onOpenDiscovery }: { onOpenDiscovery: () => void }) {
  return (
    <div className="min-h-screen bg-[#fcfbf8] text-slate-900 font-sans selection:bg-amber-200 selection:text-slate-900">
      <VerticalNav onBook={onOpenDiscovery} active="Field Services" />

      <VerticalHero
        badge="Field Services"
        title="Your dispatch board shouldn't live in three apps"
        accent="and a group text."
        sub="Leadli Field Services runs the whole day — requests, estimates, jobs, visits, dispatch, route optimization, checklists, timesheets, and payments. And it comes with the phone, marketing, and sales system the field service tools never had."
        onBook={onOpenDiscovery}
        secondary={{ label: "See what it replaces", href: "#stack" }}
        stats={[
          { value: "Request → paid", label: "One system, one contact record, one bill" },
          { value: "Built-in", label: "Route optimization and a real dispatch board" },
          { value: "Mobile", label: "Jobs, checklists, notes, and timers for the crew" },
        ]}
      />

      {/* ── Lifecycle ── */}
      <section className="relative py-20 sm:py-24 bg-white border-b border-slate-200 overflow-hidden">
        <div className="absolute inset-0 -z-10 pointer-events-none fl-light-grid" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
          <div className="max-w-3xl">
            <SectionLabel>The whole day</SectionLabel>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#12193b] tracking-tight leading-[1.06]">
              From the first ring to the last invoice.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
              Most field service stacks stop at the truck. The request that started it, the phone
              call that booked it, and the review that should follow it all live somewhere else.
              Leadli keeps the whole chain on one record.
            </p>
          </div>

          <div className="mt-10">
            <Lifecycle />
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              [
                "Customers book themselves",
                "A branded booking page or an AI receptionist takes the request — no dispatcher typing while a customer waits.",
              ],
              [
                "Dispatch sees the real day",
                "Calendar, timeline, list, and map views. Lock the visits that can't move, optimize the rest.",
              ],
              [
                "The crew has what they need",
                "Job details, checklists, notes, and a timer on mobile — synced the moment they save.",
              ],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border border-slate-200 bg-[#fcfbf8] p-5">
                <div className="text-sm font-black text-[#12193b]">{t}</div>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Dispatch ── */}
      <section className="relative py-20 sm:py-24 bg-[#fcfbf8] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <SectionLabel>Dispatch & routes</SectionLabel>
              <h2 className="text-3xl sm:text-4xl font-black text-[#12193b] tracking-tight leading-[1.06]">
                Fewer miles. More billable hours.
              </h2>
              <p className="mt-5 text-base text-slate-600 leading-relaxed">
                Route optimization proposes the order, shows you what it's moving, and lets you lock
                the visits that can't change. A crew that drives forty minutes less per day is a
                crew that finishes one more call.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Assign by availability, service area, and travel time",
                  "Lock visits, optimize the rest, review before you apply",
                  "Travel fees and buffers configured per service area",
                  "Visit statuses and checklists that update the job",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check
                      className="w-4 h-4 mt-0.5 shrink-0 text-[var(--brand-orange)]"
                      strokeWidth={3}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <DispatchMock />
            </div>
          </div>
        </div>
      </section>

      <FieldServicesStack />

      {/* ── Phone ── */}
      <section className="relative py-20 sm:py-24 bg-[#fcfbf8] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <SectionLabel>The phone</SectionLabel>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#12193b] tracking-tight leading-[1.06]">
                The call you missed is a job someone else booked.
              </h2>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
                A cloud phone system inside the same platform: tracked numbers, call recording, a
                power dialer for outbound, and an AI receptionist that answers when the office
                can't. Missed calls text back in seconds — and land on the contact record with the
                campaign that produced them.
              </p>
              <div className="mt-7">
                <CapabilityLink
                  to="/feature/$slug"
                  slug="cloud-phone"
                  name="Cloud Phone System"
                  note="Numbers, call tracking, recording, voicemail drops, and SMS from the same inbox."
                />
                <CapabilityLink
                  to="/feature/$slug"
                  slug="power-dialer"
                  name="Power Dialer"
                  note="Work a list of estimates and past customers without dialing by hand."
                />
                <CapabilityLink
                  to="/feature/$slug"
                  slug="voice-ai"
                  name="Voice AI & Conversational AI"
                  note="An AI receptionist that answers after hours, qualifies the request, and books the visit."
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <PhoneMock />
            </div>
          </div>
        </div>
      </section>

      {/* ── Marketing & sales ── */}
      <section className="relative py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <SectionLabel>Fill the schedule</SectionLabel>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#12193b] tracking-tight leading-[1.06]">
              Marketing that fills the board, not just the inbox.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
              The same platform that dispatches the work also brings it in — and then follows up on
              the estimate until it's signed. No more "we ran ads and got leads, but nobody called
              them back."
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8">
            <div>
              <div className="pb-3 border-b-2 border-[var(--brand-orange)]">
                <span className="text-xs font-black uppercase tracking-[0.16em] text-[var(--brand-orange)]">
                  Get found
                </span>
              </div>
              <CapabilityLink
                to="/feature/$slug"
                slug="websites"
                name="Websites & Domains"
                note="Fast, secure sites with booking built in — plus WordPress hosting if you'd rather keep it."
              />
              <CapabilityLink
                to="/feature/$slug"
                slug="reviews"
                name="Reputation & Reviews"
                note="Ask every finished job for a review, automatically, at the right moment."
              />
              <CapabilityLink
                to="/feature/$slug"
                slug="ad-manager"
                name="Ad Manager"
                note="Run local campaigns and see which one produced the calls that turned into jobs."
              />
              <CapabilityLink
                to="/feature/$slug"
                slug="social-scheduler"
                name="Social Media Scheduler"
                note="Before-and-after posts, seasonal reminders, and job photos on a schedule."
              />
            </div>

            <div>
              <div className="pb-3 border-b-2 border-[#3344b8]">
                <span className="text-xs font-black uppercase tracking-[0.16em] text-[#3344b8]">
                  Convert
                </span>
              </div>
              <CapabilityLink
                to="/feature/$slug"
                slug="opportunity-pipelines"
                name="Opportunity Pipelines"
                note="Every estimate has a stage, an owner, and a next step until it's won or lost."
              />
              <CapabilityLink
                to="/feature/$slug"
                slug="contracts"
                name="Contracts & e-Signatures"
                note="Send the agreement from the estimate and get it signed on the customer's phone."
              />
              <CapabilityLink
                to="/feature/$slug"
                slug="sms-marketing"
                name="SMS Marketing"
                note="Two-way texting for reminders, arrival windows, and reschedules."
              />
              <CapabilityLink
                to="/feature/$slug"
                slug="automation"
                name="Automation & Workflows"
                note="Estimate sent, no answer in three days? The follow-up already went out."
              />
            </div>

            <div>
              <div className="pb-3 border-b-2 border-emerald-600">
                <span className="text-xs font-black uppercase tracking-[0.16em] text-emerald-700">
                  Get paid
                </span>
              </div>
              <CapabilityLink
                to="/feature/$slug"
                slug="invoices-estimates"
                name="Invoices & Estimates"
                note="Quote, approve, invoice, and collect without re-keying numbers into another system."
              />
              <CapabilityLink
                to="/feature/$slug"
                slug="payments"
                name="Payments & E-Commerce"
                note="Deposits at booking, balance on completion, and card-on-file for repeat customers."
              />
              <CapabilityLink
                to="/feature/$slug"
                slug="products-inventory"
                name="Products & Inventory"
                note="Parts and equipment on the job, with the margin visible where it matters."
              />
              <CapabilityLink
                to="/feature/$slug"
                slug="reporting"
                name="Reporting & Analytics"
                note="Which crew, which service, and which campaign actually made money this month."
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Trades ── */}
      <section className="relative py-20 sm:py-24 bg-[#fcfbf8] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <SectionLabel>Who this is for</SectionLabel>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#12193b] tracking-tight leading-[1.06]">
                Built for the trades, not adapted for them.
              </h2>
              <p className="mt-5 text-base text-slate-600 leading-relaxed">
                Field Services is a configured operating system, not a generic CRM with your
                industry name on the login screen. Service areas, travel fees, staff eligibility,
                and checklists are first-class settings.
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-slate-200 rounded-2xl overflow-hidden border border-slate-200">
                {TRADES.map((t) => (
                  <div
                    key={t}
                    className="bg-white px-4 py-4 text-sm font-bold text-[#12193b] flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[var(--brand-orange)] shrink-0" />
                    {t}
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

      {/* ── Setup ── */}
      <section className="relative py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <SectionLabel>Getting live</SectionLabel>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#12193b] tracking-tight leading-[1.06]">
              We configure it. You approve it. Then it runs.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
              Field Services only works if the boring setup is right — service areas, travel fees,
              who can do what, and how long it takes. We do that part with your team, then run a
              test booking before anything goes live.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SETUP.map((s, i) => (
              <div key={s.step} className="rounded-2xl border border-slate-200 bg-[#fcfbf8] p-6">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--brand-orange)] text-[oklch(0.16_0.04_45)] text-xs font-black">
                    {i + 1}
                  </span>
                  <div className="text-base font-black text-[#12193b]">{s.step}</div>
                </div>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="/whats-new"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#12193b] text-white text-sm font-bold hover:bg-[#202c61] transition-colors"
            >
              See everything new in Leadli
              <ArrowRight className="w-4 h-4" />
            </a>
            <span className="inline-flex items-center gap-1.5 text-sm text-slate-500">
              <Star className="w-4 h-4 text-[var(--brand-orange)]" />
              Included in the platform — no separate Field Services subscription.
            </span>
          </div>
        </div>
      </section>

      <VerticalCta
        onBook={onOpenDiscovery}
        title="Bring your busiest day. We'll rebuild it."
        body="Thirty minutes. Tell us how dispatch actually runs today — the board, the group text, the calls nobody got to — and we'll show you what it looks like in one system, with the phone and follow-up attached."
      />

      <VerticalFooter onBook={onOpenDiscovery} />
    </div>
  );
}
