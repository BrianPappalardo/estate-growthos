import {
  ArrowRight,
  Mail,
  Phone,
  Building2,
  Eye,
  MousePointerClick,
  Filter,
  CheckCircle2,
  XCircle,
  Lock,
  Info,
} from "lucide-react";

export const ACCOUNT_BRIEF =
  "Independent and RIA advisors who could join the firm. Existing clients, vendors, and people already on the team are not the audience.";

export const SECTIONS = [
  { id: "access", label: "Access" },
  { id: "priority", label: "Priority" },
  { id: "followup", label: "Follow-up" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "leave", label: "Leave with" },
];

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#2b56e1]">{children}</div>
  );
}

export function SayThis({ children }: { children: React.ReactNode }) {
  return (
    <div className="tiq-say rounded-lg px-5 py-4 mt-6">
      <div className="text-[11px] font-bold uppercase tracking-wider text-[#a9791f] mb-1.5">
        Say this
      </div>
      <p className="text-[15px] leading-relaxed text-[#3a4a66]">{children}</p>
    </div>
  );
}

export function ScreenLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5b6b86] mb-3">
      <span className="w-1.5 h-1.5 rounded-full bg-[#2b56e1]" />
      {children}
    </div>
  );
}

export function TierChip({ tier }: { tier: 1 | 3 }) {
  const styles =
    tier === 1
      ? "bg-[#e8f5ec] text-[#1a7a3a] border-[#bfe6c8]"
      : "bg-[#f3f1f6] text-[#7a7388] border-[#e2dee8]";
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold border ${styles}`}
    >
      Tier {tier}
    </span>
  );
}

export function ContactChip() {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold border bg-[#e8eefc] text-[#2b56e1] border-[#c7d6f7]">
      Contact
    </span>
  );
}

export function FormChip() {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold border bg-[#fff4e6] text-[#a9791f] border-[#f3d9a8]">
      <MousePointerClick className="w-3 h-3" /> Form
    </span>
  );
}

export function DetailRow({
  label,
  value,
  mono,
  muted,
}: {
  label: string;
  value: string;
  mono?: boolean;
  muted?: boolean;
}) {
  return (
    <div className="flex flex-col">
      <dt className="text-[11px] uppercase tracking-wider text-[#5b6b86]">{label}</dt>
      <dd
        className={`text-[#0b1220] ${mono ? "font-mono text-xs" : ""} ${muted ? "text-[#9aa6bd]" : ""}`}
      >
        {value}
      </dd>
    </div>
  );
}

export {
  ArrowRight,
  Mail,
  Phone,
  Building2,
  Eye,
  MousePointerClick,
  Filter,
  CheckCircle2,
  XCircle,
  Lock,
  Info,
};
