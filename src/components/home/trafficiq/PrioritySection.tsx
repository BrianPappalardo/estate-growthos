import { Eyebrow, SayThis, ScreenLabel, TierChip, ACCOUNT_BRIEF, CheckCircle2 } from "./shared";
import { Target } from "lucide-react";

export function PrioritySection() {
  return (
    <section id="priority" className="scroll-mt-20">
      <Eyebrow>02 · Define which prospects need attention</Eyebrow>
      <h2 className="mt-3 text-2xl sm:text-[30px] font-bold text-[#0b1220] leading-tight max-w-3xl">
        How do we combine fit and engagement into a Tier 1 prospect?
      </h2>
      <div className="mt-4 max-w-3xl space-y-3 text-[#3a4a66] text-[16px] leading-relaxed">
        <p>
          Tier 1 is audience fit plus meaningful engagement. Fit comes from the account brief.
          Engagement rules can require a page path, a page count, or a visit count. The solutions
          page and Office of the CIO content are page rules. A visit threshold is a rule you set
          after looking at your own traffic.
        </p>
        <p>
          Seven or eight visits came up in conversation. It is not a product default.
          Recommendations surface the people who match. Someone can still override a tier, ignore a
          person, or categorize them. A form submission is its own reason to follow up, and it turns
          that visitor into a contact.
        </p>
      </div>

      <div className="mt-8 tiq-card rounded-xl p-5 sm:p-6">
        <ScreenLabel>Example · Recommendations</ScreenLabel>

        <div className="rounded-lg border border-[#e3e9f5] bg-[#f6f9ff] px-4 py-3 mb-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#5b6b86] mb-1">
            Account brief
          </div>
          <p className="text-sm text-[#0b1220] italic">“{ACCOUNT_BRIEF}”</p>
        </div>

        <div className="rounded-lg border border-[#d7e0ef] p-4 mb-5">
          <div className="text-sm font-bold text-[#0b1220] mb-3 flex items-center gap-2">
            <Target className="w-4 h-4 text-[#2b56e1]" /> Signals we can turn on
          </div>
          <ul className="space-y-2.5 text-sm text-[#3a4a66]">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1a7a3a] shrink-0" />
              Page path contains{" "}
              <code className="font-mono text-xs bg-[#eef1f6] px-1.5 py-0.5 rounded">
                /solutions
              </code>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1a7a3a] shrink-0" />
              Page path contains{" "}
              <code className="font-mono text-xs bg-[#eef1f6] px-1.5 py-0.5 rounded">
                office-of-the-cio
              </code>
            </li>
            <li className="flex items-center gap-2 flex-wrap">
              <CheckCircle2 className="w-4 h-4 text-[#1a7a3a] shrink-0" />
              Visits at or above a number you choose
              <input
                disabled
                placeholder="Set after we look at your data"
                className="text-xs px-2 py-1 rounded-md border border-[#d7e0ef] bg-[#fbfcfe] text-[#5b6b86] w-52 outline-none"
              />
              <span className="tiq-chip-muted px-2 py-0.5 rounded-md text-[11px] font-medium">
                7 or 8 was discussed. Not set.
              </span>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <PriorityRow
            name="Maya Chen"
            tier={<TierChip tier={1} />}
            why="Fits the advisor brief. 8 visits. Viewed Solutions and Office of the CIO."
          />
          <PriorityRow
            name="James Okonkwo"
            tier={<TierChip tier={1} />}
            why="Submitted the Advisor interest form. Direct reason to follow up."
          />
          <PriorityRow
            name="Priya Shah"
            tier={<TierChip tier={3} />}
            why="One homepage visit. Weak fit for advisor recruiting."
          />
        </div>

        <p className="mt-4 text-sm text-[#5b6b86] italic">
          This list is produced from the brief and the rules. Nobody has to scan raw traffic to find
          these three.
        </p>
      </div>

      <SayThis>
        Tier 1 is fit for advisor recruiting plus real engagement, not a visit count by itself. We
        can write rules for the solutions page, the Office of the CIO, and a visit threshold. Seven
        or eight came up last time. I’d rather look at your traffic before we lock a number.
        Recommendations brings those people up on its own. You can still override a tier, ignore
        someone, or categorize them. A form fill is its own reason to call, and that person becomes
        a contact.
      </SayThis>
    </section>
  );
}

function PriorityRow({ name, tier, why }: { name: string; tier: React.ReactNode; why: string }) {
  return (
    <div className="border border-[#eef2f8] rounded-lg p-4 flex flex-col sm:flex-row sm:items-center gap-3">
      <div className="flex items-center gap-3 min-w-[220px]">
        <span className="font-semibold text-sm text-[#0b1220]">{name}</span>
        {tier}
      </div>
      <p className="text-sm text-[#3a4a66] flex-1">{why}</p>
      <div className="flex gap-1.5 shrink-0">
        <span className="tiq-chip-muted px-2 py-1 rounded-md text-[11px] font-medium">
          Override tier
        </span>
        <span className="tiq-chip-muted px-2 py-1 rounded-md text-[11px] font-medium">Ignore</span>
        <span className="tiq-chip-muted px-2 py-1 rounded-md text-[11px] font-medium">
          Categorize
        </span>
      </div>
    </div>
  );
}
