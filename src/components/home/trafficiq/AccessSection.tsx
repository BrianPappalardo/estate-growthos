import {
  Eyebrow,
  SayThis,
  ScreenLabel,
  TierChip,
  ContactChip,
  FormChip,
  DetailRow,
  ArrowRight,
  Eye,
  Building2,
  CheckCircle2,
  Lock,
  Filter,
} from "./shared";

export function AccessSection() {
  return (
    <section id="access" className="scroll-mt-20">
      <Eyebrow>01 · Confirm what we can access</Eyebrow>
      <h2 className="mt-3 text-2xl sm:text-[30px] font-bold text-[#0b1220] leading-tight max-w-3xl">
        What visitor and firm information can we see, and how does it reach the people who need it?
      </h2>
      <div className="mt-4 max-w-3xl space-y-3 text-[#3a4a66] text-[16px] leading-relaxed">
        <p>
          When Traffic IQ matches a visitor, you see a person and a firm: name, title, company,
          industry, and sometimes a LinkedIn URL. That is the identified slice. Most sessions stay
          anonymous. A form with an email or phone is the reliable tie to an individual.
        </p>
        <p>
          Pages, repeat visits, and campaign source sit on that person. Video watch time is not
          captured. A visit to a page, including a video page or the Office of the CIO page, can be
          used as a rule. The site tracker has to be installed for pages and campaigns. Forms also
          need field mapping.
        </p>
        <p>
          Admins see everyone. A viewer can be limited to people assigned to them. New people can be
          routed round-robin, to one owner, or by rules. HubSpot receives a person by email: we
          create or update that contact and store the Traffic IQ fields. After a push, the button
          opens the HubSpot record.
        </p>
      </div>

      <div className="mt-8 tiq-card rounded-xl p-5 sm:p-6">
        <ScreenLabel>Example</ScreenLabel>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Traffic card */}
          <div className="tiq-card rounded-lg border border-[#d7e0ef] overflow-hidden">
            <div className="px-4 py-3 border-b border-[#d7e0ef] flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#2b56e1]" />
              <span className="font-bold text-sm text-[#0b1220]">Traffic</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wider text-[#5b6b86] border-b border-[#eef2f8]">
                    <th className="px-4 py-2 font-semibold">Name</th>
                    <th className="px-4 py-2 font-semibold">Title</th>
                    <th className="px-4 py-2 font-semibold">Firm</th>
                    <th className="px-4 py-2 font-semibold">Visits</th>
                    <th className="px-4 py-2 font-semibold">Tier</th>
                    <th className="px-4 py-2 font-semibold">Source</th>
                  </tr>
                </thead>
                <tbody className="text-[#0b1220]">
                  <tr className="border-b border-[#eef2f8] bg-[#f6f9ff]">
                    <td className="px-4 py-2.5 font-semibold">Maya Chen</td>
                    <td className="px-4 py-2.5">Managing Partner</td>
                    <td className="px-4 py-2.5">Northshore Wealth Partners</td>
                    <td className="px-4 py-2.5">8</td>
                    <td className="px-4 py-2.5">
                      <TierChip tier={1} />
                    </td>
                    <td className="px-4 py-2.5 text-[#5b6b86]">linkedin / advisor-recruiting</td>
                  </tr>
                  <tr className="border-b border-[#eef2f8]">
                    <td className="px-4 py-2.5 font-semibold">James Okonkwo</td>
                    <td className="px-4 py-2.5">Independent Advisor</td>
                    <td className="px-4 py-2.5">Okonkwo Advisory</td>
                    <td className="px-4 py-2.5">3</td>
                    <td className="px-4 py-2.5">
                      <ContactChip />
                    </td>
                    <td className="px-4 py-2.5 text-[#5b6b86]">
                      referral / evans-intro <FormChip />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-semibold">Priya Shah</td>
                    <td className="px-4 py-2.5">Analyst</td>
                    <td className="px-4 py-2.5">Harbor Regional Bank</td>
                    <td className="px-4 py-2.5">1</td>
                    <td className="px-4 py-2.5">
                      <TierChip tier={3} />
                    </td>
                    <td className="px-4 py-2.5 text-[#5b6b86]">direct</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="px-4 py-2.5 border-t border-[#eef2f8] text-xs text-[#5b6b86] italic">
              These are identified people. Most sessions on the site stay anonymous.
            </div>

            <div className="border-t border-[#d7e0ef] bg-[#fbfcfe] p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#5b6b86] mb-2">
                Selected · Maya Chen
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
                <DetailRow
                  label="Firm"
                  value="Northshore Wealth Partners · RIA · Wealth management"
                />
                <DetailRow label="LinkedIn" value="linkedin.com/in/maya-chen-example" mono />
                <DetailRow label="Visits" value="8 visits over 18 days" />
                <DetailRow label="Form" value="none" />
                <DetailRow label="Email" value="not on file" muted />
                <DetailRow label="First touch" value="linkedin / paid / advisor-recruiting" />
                <DetailRow label="Last touch" value="linkedin / paid / advisor-recruiting" />
              </dl>
              <div className="mt-3">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#5b6b86] mb-1.5">
                  Pages
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="tiq-chip-muted px-2 py-1 rounded-md text-xs font-medium">
                    /solutions · 4
                  </span>
                  <span className="tiq-chip-muted px-2 py-1 rounded-md text-xs font-medium">
                    /insights/office-of-the-cio · 3
                  </span>
                  <span className="tiq-chip-muted px-2 py-1 rounded-md text-xs font-medium">
                    /advisors · 2
                  </span>
                </div>
              </div>
              <p className="mt-3 text-xs text-[#5b6b86] italic">
                No video-watch data. The Office of the CIO page view is the signal.
              </p>
            </div>
          </div>

          {/* HubSpot card */}
          <div className="tiq-card rounded-lg border border-[#d7e0ef] overflow-hidden">
            <div className="px-4 py-3 border-b border-[#d7e0ef] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#2b56e1]" />
                <span className="font-bold text-sm text-[#0b1220]">HubSpot</span>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#e8f5ec] text-[#1a7a3a] border border-[#bfe6c8]">
                <CheckCircle2 className="w-3 h-3" /> Connected
              </span>
            </div>
            <div className="p-4">
              <div className="text-xs text-[#5b6b86] mb-3">Property group: Traffic IQ</div>

              <div className="border border-[#eef2f8] rounded-lg p-3 mb-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-semibold text-sm text-[#0b1220]">James Okonkwo</span>
                  <span className="text-[11px] text-[#5b6b86]">Pushed by email</span>
                </div>
                <div className="text-[11px] text-[#5b6b86] mb-2.5 leading-relaxed">
                  name, title, company, visits, pages, tier, campaign, form
                </div>
                <button className="tiq-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold">
                  Open in HubSpot <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="border border-[#eef2f8] rounded-lg p-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-semibold text-sm text-[#0b1220]">Maya Chen</span>
                  <span className="text-[11px] text-[#5b6b86]">No email on file</span>
                </div>
                <button
                  disabled
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-[#eef1f6] text-[#9aa6bd] cursor-not-allowed border border-[#e2e8f3]"
                >
                  <Lock className="w-3 h-3" /> Push to HubSpot
                </button>
                <div className="text-[11px] text-[#5b6b86] mt-2">Add an email before pushing.</div>
              </div>

              <ul className="mt-4 space-y-2 text-sm text-[#3a4a66]">
                <li className="flex items-start gap-2">
                  <Filter className="w-3.5 h-3.5 mt-0.5 text-[#2b56e1] shrink-0" />
                  Filter any list to Pushed to HubSpot or Not pushed to HubSpot.
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-3.5 h-3.5 mt-0.5 text-[#2b56e1] shrink-0" />A workflow
                  can push someone who matches a step, once they have an email.
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-3.5 h-3.5 mt-0.5 text-[#2b56e1] shrink-0" />
                  Import a HubSpot list, such as Advisor prospects — Q4, and start a relationship
                  plan for each person. A list is a snapshot. It does not stay in sync.
                </li>
              </ul>
            </div>
            <div className="px-4 py-2.5 border-t border-[#eef2f8] text-[11px] text-[#5b6b86] italic">
              Creates or updates the HubSpot contact that owns this email. Later edits inside
              HubSpot are not written back.
            </div>
          </div>
        </div>
      </div>

      <SayThis>
        What you’re seeing is the identified slice, not every hit on the site. A match gives you the
        person and the firm. A form with an email is the clean link to an individual. Pages, return
        visits, and the campaign are on that person. We don’t get video watch time. A visit to the
        CIO page can still be a rule. Admins see the full list, and we can limit someone to the
        people assigned to them. HubSpot is the handoff we’re turning on. We push by email, and
        after that the button opens their record. If we only have a name and a firm, we work them
        here and on LinkedIn, and we push once we have an email. Importing a HubSpot list goes the
        other way: those people already exist there, and we can start a relationship plan for each
        of them. We don’t mirror every later edit back from HubSpot.
      </SayThis>
    </section>
  );
}
