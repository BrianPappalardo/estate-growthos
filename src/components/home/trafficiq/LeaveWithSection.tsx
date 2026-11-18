import { useState } from "react";
import { Eyebrow, SayThis, ScreenLabel, CheckCircle2 } from "./shared";
import { ClipboardCheck } from "lucide-react";

const CHECKLIST_ITEMS = [
  "Tracker on the site, and form fields mapped",
  "Account brief: who a priority advisor is",
  "Page rules for Solutions and Office of the CIO",
  "Visit threshold, chosen after we look at the data",
  "HubSpot connected, and a decision on which lists to import",
  "Users for Evan, Scott, and Bill, plus who owns the first pass",
  "LinkedIn connected on Engage for the people who will message",
  "Written definition of a Tier 1 prospect",
  "The review habit: recommendations list, form submitters called out, no pager on a visit count",
];

export function LeaveWithSection() {
  const [checked, setChecked] = useState<boolean[]>(() => CHECKLIST_ITEMS.map(() => false));

  const toggle = (i: number) => setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

  return (
    <section id="leave" className="scroll-mt-20">
      <Eyebrow>05 · Setup, owners, and what we decide today</Eyebrow>
      <h2 className="mt-3 text-2xl sm:text-[30px] font-bold text-[#0b1220] leading-tight max-w-3xl">
        What do we leave with, and what still has to be set up?
      </h2>
      <div className="mt-4 max-w-3xl space-y-3 text-[#3a4a66] text-[16px] leading-relaxed">
        <p>
          We leave with a definition of a priority prospect, a simple owner and next-step habit, and
          a short setup list. The tracker goes on the site, the brief says who a good advisor
          prospect is, and the page rules name solutions and Office of the CIO. The visit number
          waits until we look at the data.
        </p>
        <p>
          HubSpot is the connection being turned on. LinkedIn is connected on Engage for the people
          who will send messages. Evan, Scott, and Bill can all be users in the same workspace.
        </p>
      </div>

      <div className="mt-8 tiq-card rounded-xl p-5 sm:p-6">
        <ScreenLabel>Example · Agree before we hang up</ScreenLabel>
        <div className="text-sm font-bold text-[#0b1220] mb-4 flex items-center gap-2">
          <ClipboardCheck className="w-4 h-4 text-[#2b56e1]" /> Agree before we hang up
        </div>
        <ul className="space-y-2.5">
          {CHECKLIST_ITEMS.map((item, i) => (
            <li key={i}>
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center gap-3 text-left rounded-lg px-3 py-2.5 border border-[#eef2f8] hover:border-[#c7d6f7] hover:bg-[#f6f9ff] transition-colors"
              >
                <span
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                    checked[i]
                      ? "bg-[#2b56e1] border-[#2b56e1] text-white"
                      : "bg-white border-[#c7d6f7] text-transparent"
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </span>
                <span
                  className={`text-sm ${checked[i] ? "text-[#5b6b86] line-through" : "text-[#0b1220]"}`}
                >
                  {item}
                </span>
                <span className="ml-auto text-[11px] text-[#9aa6bd] shrink-0">When: ____</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-5 rounded-lg bg-[#f6f9ff] border border-[#e3e9f5] px-4 py-3 text-sm text-[#3a4a66]">
          LinkedIn tools are on Engage. The HubSpot connection is the integration being turned on,
          not a separate Traffic IQ fee.
        </div>
      </div>

      <SayThis>
        The goal for today is a shared picture of what we can see, a first definition of Tier 1, and
        a simple process with owners. Setup is the tracker, the brief, those page rules, HubSpot,
        and LinkedIn on Engage for whoever will actually message. Evan, Scott, and Bill can all be
        users, and we’ll assign owners so each person has a list. I don’t have a price on this page.
        LinkedIn is Engage. HubSpot is the connection we’re turning on, not an extra Traffic IQ
        charge. We can put a when next to each setup item before we hang up.
      </SayThis>
    </section>
  );
}
