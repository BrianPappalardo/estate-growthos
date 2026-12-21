import { Check, Minus } from "lucide-react";
import { SectionLabel } from "./VerticalChrome";
import { COMPARISON, STACK } from "./field-services-data";

export function FieldServicesStack() {
  return (
    <section
      id="stack"
      className="relative py-20 sm:py-24 bg-white border-b border-slate-200 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl">
          <SectionLabel>What it replaces</SectionLabel>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#12193b] tracking-tight leading-[1.06]">
            One bill instead of five.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
            The field service software handles the truck. Everything else — the phone, the
            follow-up, the reviews, the proposals — gets bought separately, integrated badly, and
            paid for monthly. That's the stack we replace.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-[#fcfbf8] p-6 sm:p-7">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400 mb-4">
              The typical stack
            </div>
            <div className="space-y-3">
              {STACK.map((item) => (
                <div
                  key={item.tool}
                  className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200 last:border-b-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-400 line-through">{item.tool}</div>
                    <div className="text-[11px] text-slate-400">{item.note}</div>
                  </div>
                  <span className="text-xs font-black tabular-nums text-slate-400 line-through whitespace-nowrap">
                    {item.range}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-slate-300 flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                Combined
              </span>
              <span className="text-sm font-black text-slate-500 tabular-nums">
                ~$350–$1,400 / mo
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border-2 border-[var(--brand-orange)] bg-[#12193b] p-6 sm:p-7 text-white">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[var(--brand-orange)]">
              With Leadli
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-4xl font-black tracking-tight">$199</span>
              <span className="text-sm font-bold text-white/60">/ mo</span>
            </div>
            <p className="mt-2 text-sm text-white/70 leading-relaxed">
              The platform, including Field Services, the phone system, marketing, pipelines,
              proposals, payments, and reporting.
            </p>
            <div className="mt-5 pt-5 border-t border-white/15 space-y-2.5">
              {[
                "One login, one contact record",
                "No per-tool integrations to maintain",
                "Hourly build help when you want us to do the work",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm text-white/80">
                  <Check
                    className="w-4 h-4 mt-0.5 shrink-0 text-[var(--brand-orange)]"
                    strokeWidth={3}
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-5 text-xs text-slate-500 leading-relaxed max-w-3xl">
          Ranges reflect typical published pricing for a 5–10 person crew and are illustrative, not
          a quote. Your actual cost depends on seats, volume, and how much of the build you want us
          to handle.
        </p>

        <div className="mt-12 rounded-2xl border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-12 bg-[#12193b] text-white">
            <div className="col-span-6 px-4 py-3 text-[11px] font-black uppercase tracking-wider">
              Capability
            </div>
            <div className="col-span-3 px-3 py-3 text-[11px] font-black uppercase tracking-wider text-center border-l border-white/10">
              Field service tool
            </div>
            <div className="col-span-3 px-3 py-3 text-[11px] font-black uppercase tracking-wider text-center border-l border-white/10 text-[var(--brand-orange)]">
              Leadli
            </div>
          </div>
          {COMPARISON.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-12 border-b border-slate-200 last:border-b-0 odd:bg-white even:bg-[#fcfbf8]"
            >
              <div className="col-span-6 px-4 py-2.5 text-[13px] font-semibold text-[#12193b]">
                {row.label}
              </div>
              <div className="col-span-3 px-3 py-2.5 flex items-center justify-center border-l border-slate-200">
                {row.ops ? (
                  <Check className="w-4 h-4 text-emerald-600" strokeWidth={3} />
                ) : (
                  <Minus className="w-4 h-4 text-slate-300" strokeWidth={3} />
                )}
              </div>
              <div className="col-span-3 px-3 py-2.5 flex items-center justify-center border-l border-slate-200 bg-[var(--brand-orange)]/[0.04]">
                <Check className="w-4 h-4 text-[var(--brand-orange)]" strokeWidth={3} />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Field service software is built for the truck. It's rarely built for the phone call that
          booked it, or the review that brings the next one.
        </p>
      </div>
    </section>
  );
}
