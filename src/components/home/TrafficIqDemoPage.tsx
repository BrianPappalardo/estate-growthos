import { useEffect, useState } from "react";
import { SECTIONS, Info } from "./trafficiq/shared";
import { AccessSection } from "./trafficiq/AccessSection";
import { PrioritySection } from "./trafficiq/PrioritySection";
import { FollowUpSection } from "./trafficiq/FollowUpSection";
import { LinkedInSection } from "./trafficiq/LinkedInSection";
import { LeaveWithSection } from "./trafficiq/LeaveWithSection";

export function TrafficIqDemoPage() {
  const [active, setActive] = useState("access");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="tiq-bg min-h-screen font-sans">
      {/* Sticky nav */}
      <header className="tiq-sticky sticky top-0 z-50">
        <div className="max-w-[1120px] mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <div className="font-bold text-[#0b1220] text-sm sm:text-base whitespace-nowrap">
            Advisor recruiting with Traffic IQ
          </div>
          <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={`tiq-nav-link px-3 py-1.5 rounded-md text-xs sm:text-sm whitespace-nowrap transition-colors ${
                  active === s.id ? "is-active" : ""
                }`}
              >
                {s.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Title block */}
      <div className="max-w-[1120px] mx-auto px-6 pt-14 pb-10">
        <h1 className="text-3xl sm:text-[40px] leading-[1.1] font-black text-[#0b1220] tracking-tight">
          Advisor recruiting with Traffic IQ
        </h1>
        <p className="mt-3 text-lg text-[#3a4a66] max-w-2xl">
          What we can see today, who needs attention, and how that person reaches the team.
        </p>
        <div className="mt-5 tiq-chip inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm">
          <Info className="w-4 h-4" />
          The live portal is open beside this page. Trial accounts hide LinkedIn, and HubSpot is the
          connection we are turning on, so those two screens are shown here.
        </div>
      </div>

      <main className="max-w-[1120px] mx-auto px-6 pb-24 space-y-24">
        <AccessSection />
        <PrioritySection />
        <FollowUpSection />
        <LinkedInSection />
        <LeaveWithSection />
      </main>
    </div>
  );
}
