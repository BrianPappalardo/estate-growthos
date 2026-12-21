import { Check, MapPin, PhoneMissed, Route } from "lucide-react";
import { LANES, LIFECYCLE, TONE_FALLBACK, TONE_STYLES } from "./field-services-data";

export function Lifecycle() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
      <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
        {LIFECYCLE.map((stage, i) => {
          const Icon = stage.icon;
          return (
            <div key={stage.label} className="flex flex-col items-center text-center gap-2">
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                  i === LIFECYCLE.length - 1
                    ? "bg-[var(--brand-orange)] text-[oklch(0.16_0.04_45)]"
                    : "bg-[#12193b]/5 text-[#12193b] border border-[#12193b]/10"
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-[#12193b] leading-tight">
                {stage.label}
              </span>
            </div>
          );
        })}
      </div>
      <p className="mt-6 pt-5 border-t border-slate-200 text-xs text-slate-500 leading-relaxed">
        Requests become jobs, jobs hold multiple visits, and visit status drives the job status.
        Your team can start at whichever stage the work is actually at — there's no forced sequence.
      </p>
    </div>
  );
}

export function DispatchMock() {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
      <div className="flex items-center gap-2 px-4 h-10 bg-[#12193b]">
        <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        <span className="ml-2 text-[11px] font-bold tracking-wide text-white/70">
          Leadli — Field Services · Schedule
        </span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[var(--brand-orange)]">
          <Route className="w-3 h-3" />
          Route optimized
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5">
        <div className="lg:col-span-3 p-4 sm:p-5">
          <div className="grid grid-cols-8 gap-1 mb-2 pl-14">
            {["8a", "9a", "10a", "11a", "12p", "1p", "2p", "3p"].map((t) => (
              <div key={t} className="text-[9px] font-bold text-slate-400 text-center">
                {t}
              </div>
            ))}
          </div>

          <div className="space-y-2">
            {LANES.map((lane) => (
              <div key={lane.tech} className="flex items-center gap-2">
                <div className="w-12 shrink-0 flex items-center gap-1.5">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#3344b8]/10 text-[#3344b8] text-[9px] font-black">
                    {lane.initials}
                  </span>
                </div>
                <div className="flex-1 grid grid-cols-8 gap-1">
                  {lane.blocks.map((b) => {
                    const tone = TONE_STYLES[b.tone] ?? TONE_FALLBACK;
                    return (
                      <div
                        key={b.label}
                        className={`rounded-md border px-1.5 py-1.5 ${tone.bg} ${tone.border} min-w-0`}
                        style={{ gridColumn: `${b.start} / span ${b.span}` }}
                      >
                        <div className={`text-[9px] font-black truncate ${tone.text}`}>
                          {b.label}
                        </div>
                        <div className="text-[8px] font-semibold text-slate-500 truncate">
                          {b.who}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-[10px] font-black text-emerald-700">
              <Check className="w-3 h-3" strokeWidth={3} /> 41 min of drive time saved today
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-100 border border-slate-200 text-[10px] font-bold text-slate-600">
              2 visits locked
            </span>
          </div>
        </div>

        <div className="lg:col-span-2 border-t lg:border-t-0 lg:border-l border-slate-200 bg-[#fcfbf8] p-4">
          <div className="flex items-center gap-1.5 mb-3">
            <MapPin className="w-3.5 h-3.5 text-[var(--brand-orange)]" />
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">
              Ray's route
            </span>
          </div>
          <ol className="space-y-2.5">
            {[
              ["8:00", "Alvarez — furnace tune-up"],
              ["10:20", "Webb — AC install"],
              ["1:15", "Parts pickup"],
              ["2:00", "Chen — water heater"],
            ].map(([time, stop], i) => (
              <li key={stop} className="flex items-start gap-2">
                <span className="mt-0.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#12193b] text-white text-[8px] font-black shrink-0">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold text-slate-400 tabular-nums">{time}</div>
                  <div className="text-[11px] font-semibold text-[#12193b] leading-snug">
                    {stop}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export function PhoneMock() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-rose-50 border border-rose-200 text-rose-600">
          <PhoneMissed className="w-4 h-4" />
        </span>
        <div>
          <div className="text-[11px] font-black text-[#12193b]">Missed call · 4:12 PM</div>
          <div className="text-[10px] font-semibold text-slate-500">
            (555) 013-4471 · Google Ads
          </div>
        </div>
        <span className="ml-auto text-[9px] font-black uppercase tracking-wider text-slate-400">
          Auto
        </span>
      </div>

      <div className="mt-4 rounded-xl bg-[#fcfbf8] border border-slate-200 p-3">
        <div className="text-[9px] font-black uppercase tracking-wider text-slate-400 mb-1">
          Text sent 8 seconds later
        </div>
        <p className="text-[12px] leading-relaxed text-slate-700">
          Sorry we missed you — this is Northshore Heating &amp; Air. What's going on with your
          system? Reply here and we'll get a tech scheduled.
        </p>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-700">
          Reply in 2m
        </span>
        <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-bold text-slate-600">
          Logged on contact
        </span>
        <span className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-[10px] font-bold text-amber-700">
          Task for dispatch
        </span>
      </div>
    </div>
  );
}
