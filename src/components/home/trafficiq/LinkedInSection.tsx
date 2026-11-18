import { Eyebrow, SayThis, ScreenLabel, ArrowRight, Mail, Lock } from "./shared";
import { Linkedin } from "lucide-react";

export function LinkedInSection() {
  return (
    <section id="linkedin" className="scroll-mt-20">
      <Eyebrow>04 · Personal outreach and where opportunities come from</Eyebrow>
      <h2 className="mt-3 text-2xl sm:text-[30px] font-bold text-[#0b1220] leading-tight max-w-3xl">
        How do we use this for LinkedIn, and how do campaigns show up in boot camp?
      </h2>
      <div className="mt-4 max-w-3xl space-y-3 text-[#3a4a66] text-[16px] leading-relaxed">
        <p>
          On the Engage plan, a connected LinkedIn account can send a connection request or a
          message from the person. The draft can use the pages they visited. Campaign and referral
          tags stay on the person and are included when they are pushed to HubSpot.
        </p>
        <p>
          Boot camp is your stage, in your pipeline or in HubSpot. The same person and the same
          campaign feed that stage. Traffic IQ does not have a boot camp module.
        </p>
      </div>

      <div className="mt-8 space-y-6">
        {/* LinkedIn composer */}
        <div className="tiq-card rounded-xl p-5 sm:p-6">
          <ScreenLabel>Example · LinkedIn</ScreenLabel>
          <div className="rounded-md bg-[#fff7e6] border border-[#f3d9a8] px-4 py-2.5 mb-4 text-sm text-[#8a6a1a] flex items-center gap-2">
            <Lock className="w-4 h-4 shrink-0" />A trial account does not show this. LinkedIn tools
            are on Engage.
          </div>

          <div className="border border-[#d7e0ef] rounded-lg p-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#5b6b86] mb-2">
              To
            </div>
            <div className="text-sm font-semibold text-[#0b1220] mb-3">
              Maya Chen, Managing Partner, Northshore Wealth Partners
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              <span className="tiq-chip px-2 py-1 rounded-md text-[11px] font-medium">
                8 visits
              </span>
              <span className="tiq-chip px-2 py-1 rounded-md text-[11px] font-medium">
                Solutions
              </span>
              <span className="tiq-chip px-2 py-1 rounded-md text-[11px] font-medium">
                Office of the CIO
              </span>
            </div>

            <div className="text-[11px] font-bold uppercase tracking-wider text-[#5b6b86] mb-2">
              Draft message
            </div>
            <div className="rounded-md border border-[#eef2f8] bg-[#fbfcfe] px-4 py-3 text-sm text-[#0b1220] leading-relaxed mb-4">
              Maya — you spent time with our solutions page and the Office of the CIO piece. Happy
              to share how advisors use that with their own prospects, if useful.
            </div>

            <div className="flex flex-wrap gap-2">
              <button className="tiq-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold">
                <Linkedin className="w-3.5 h-3.5" /> Send connection request
              </button>
              <button className="tiq-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold">
                <Mail className="w-3.5 h-3.5" /> Send message
              </button>
            </div>
            <p className="mt-3 text-xs text-[#5b6b86] italic">
              Shown from her record so the note matches what she actually read.
            </p>
          </div>
        </div>

        {/* From campaign to boot camp */}
        <div className="tiq-card rounded-xl p-5 sm:p-6">
          <ScreenLabel>Example · From campaign to boot camp</ScreenLabel>

          <div className="space-y-5">
            <FlowLane
              name="James"
              steps={[
                "referral / evans-intro",
                "Advisor interest form",
                "Scott owns the next step",
                "HubSpot contact, campaign fields included",
                "stage: Boot camp",
              ]}
              lastStageLabel="Your stage"
            />
            <FlowLane
              name="Maya"
              steps={[
                "linkedin / advisor-recruiting",
                "Tier 1, no email yet",
                "LinkedIn note first",
                "HubSpot after an email exists",
                "the same stages if she progresses",
              ]}
              lastStageLabel="Your stage"
            />
          </div>

          <p className="mt-5 text-sm text-[#5b6b86] italic">
            Boot camp stays yours. We keep the person and the campaign attached so you can see which
            sources reach it.
          </p>
        </div>
      </div>

      <SayThis>
        Their trial won’t show LinkedIn, which is why this screen is here. On Engage, someone
        connects LinkedIn and can send a connection request or a message from the person, using the
        pages they actually viewed. The campaign stays on the person and goes to HubSpot with them.
        Boot camp stays your stage. We feed it the same person and the same campaign. We don’t have
        a boot camp product of our own.
      </SayThis>
    </section>
  );
}

function FlowLane({
  name,
  steps,
  lastStageLabel,
}: {
  name: string;
  steps: string[];
  lastStageLabel: string;
}) {
  return (
    <div>
      <div className="text-sm font-bold text-[#0b1220] mb-2">{name}</div>
      <div className="flex flex-wrap items-center gap-2">
        {steps.map((step, i) => {
          const isLast = i === steps.length - 1;
          return (
            <div key={i} className="flex items-center gap-2">
              <span
                className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                  isLast
                    ? "bg-[#e8f5ec] text-[#1a7a3a] border border-[#bfe6c8]"
                    : "bg-[#eef1f6] text-[#3a4a66] border border-[#e2e8f3]"
                }`}
              >
                {isLast && (
                  <span className="text-[10px] uppercase tracking-wider block text-[#1a7a3a] mb-0.5">
                    {lastStageLabel}
                  </span>
                )}
                {step}
              </span>
              {!isLast && <ArrowRight className="w-3.5 h-3.5 text-[#9aa6bd] shrink-0" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
