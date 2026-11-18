import {
  Eyebrow,
  SayThis,
  ScreenLabel,
  TierChip,
  ContactChip,
  ArrowRight,
  MousePointerClick,
  Lock,
} from "./shared";
import { ListChecks } from "lucide-react";

export function FollowUpSection() {
  return (
    <section id="followup" className="scroll-mt-20">
      <Eyebrow>03 · Build a practical follow-up process</Eyebrow>
      <h2 className="mt-3 text-2xl sm:text-[30px] font-bold text-[#0b1220] leading-tight max-w-3xl">
        How does a qualified person reach an owner and a next step?
      </h2>
      <div className="mt-4 max-w-3xl space-y-3 text-[#3a4a66] text-[16px] leading-relaxed">
        <p>
          The working list is Recommendations: who they are, why they are here, who owns them, and
          the next step. From traffic review you can build a relationship plan, ignore them,
          categorize them, or push them to HubSpot. Tasks and notes hold the next step.
        </p>
        <p>
          Nothing pages the team on the seventh visit. The regular review is this list, plus the
          traffic summary, which calls out form submitters.
        </p>
      </div>

      <div className="mt-8 tiq-card rounded-xl p-5 sm:p-6">
        <ScreenLabel>Example · Today’s list</ScreenLabel>

        <div className="inline-flex items-center gap-2 tiq-chip px-3 py-1.5 rounded-lg text-sm font-medium mb-5">
          <MousePointerClick className="w-4 h-4" />1 form submission this period — James Okonkwo.
        </div>

        {/* Maya row */}
        <div className="border border-[#eef2f8] rounded-lg p-4 mb-3">
          <div className="flex flex-col lg:flex-row lg:items-start gap-4">
            <div className="flex items-center gap-3 min-w-[200px]">
              <span className="font-semibold text-sm text-[#0b1220]">Maya Chen</span>
              <TierChip tier={1} />
            </div>
            <div className="flex-1 space-y-2 text-sm">
              <div className="flex flex-wrap gap-x-6 gap-y-1">
                <span className="text-[#5b6b86]">Owner:</span>
                <span className="font-medium text-[#0b1220]">Unassigned</span>
                <span className="inline-flex items-center gap-1 ml-2">
                  <span className="text-[#5b6b86]">Assign:</span>
                  <span className="tiq-chip-muted px-1.5 py-0.5 rounded text-[11px]">Evan</span>
                  <span className="tiq-chip-muted px-1.5 py-0.5 rounded text-[11px]">Scott</span>
                  <span className="tiq-chip-muted px-1.5 py-0.5 rounded text-[11px]">Bill</span>
                </span>
              </div>
              <div>
                <span className="text-[#5b6b86]">Next step: </span>
                <span className="text-[#0b1220]">
                  LinkedIn note about the Office of the CIO piece.
                </span>
              </div>
              <div>
                <span className="text-[#5b6b86]">Task: </span>
                <span className="text-[#9aa6bd] italic">none yet</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 shrink-0">
              <span className="tiq-chip-muted px-2 py-1 rounded-md text-[11px] font-medium">
                Build relationship plan
              </span>
              <span className="tiq-chip-muted px-2 py-1 rounded-md text-[11px] font-medium">
                Ignore
              </span>
              <span className="tiq-chip-muted px-2 py-1 rounded-md text-[11px] font-medium">
                Categorize
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium bg-[#eef1f6] text-[#9aa6bd] border border-[#e2e8f3]">
                <Lock className="w-3 h-3" /> Push to HubSpot
              </span>
            </div>
          </div>
          <div className="text-[11px] text-[#9aa6bd] mt-2">Needs an email.</div>
        </div>

        {/* James row */}
        <div className="border border-[#eef2f8] rounded-lg p-4">
          <div className="flex flex-col lg:flex-row lg:items-start gap-4">
            <div className="flex items-center gap-3 min-w-[200px]">
              <span className="font-semibold text-sm text-[#0b1220]">James Okonkwo</span>
              <ContactChip />
            </div>
            <div className="flex-1 space-y-2 text-sm">
              <div>
                <span className="text-[#5b6b86]">Owner: </span>
                <span className="font-medium text-[#0b1220]">Scott</span>
              </div>
              <div>
                <span className="text-[#5b6b86]">Next step: </span>
                <span className="text-[#0b1220]">Call about the November boot camp.</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#5b6b86]">Task: </span>
                <span className="inline-flex items-center gap-1.5 tiq-chip px-2 py-0.5 rounded-md text-xs font-semibold">
                  <ListChecks className="w-3 h-3" /> Call James
                </span>
                <span className="text-[11px] text-[#5b6b86]">due tomorrow</span>
              </div>
              <div className="rounded-md bg-[#fbfcfe] border border-[#eef2f8] px-3 py-2 text-xs text-[#3a4a66] italic">
                “Asked about the November boot camp. Came from Evan’s intro.”
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 shrink-0">
              <span className="tiq-btn inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold">
                Open in HubSpot <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm text-[#3a4a66]">
          Assignment can send new people round-robin, to one owner, or by rules. Viewers can be
          limited to their own assignments. Admins still see everyone.
        </p>
      </div>

      <SayThis>
        The daily loop is this list. Who, why, who owns them, and the next step. From traffic you
        can start a relationship plan, ignore someone, categorize them, or push them to HubSpot.
        Tasks and notes hold what happens next. Nothing pages you on the seventh visit. This list,
        and the summary that calls out form fills, is the review. We can decide on this call who
        reviews Tier 1, and whether Scott, Bill, or Evan owns the first pass.
      </SayThis>
    </section>
  );
}
