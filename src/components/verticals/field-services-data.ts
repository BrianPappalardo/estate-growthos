import {
  CalendarCheck,
  ClipboardCheck,
  CreditCard,
  FileText,
  Inbox,
  ListChecks,
  Receipt,
  Route,
  Users,
} from "lucide-react";

export const LIFECYCLE = [
  { icon: Inbox, label: "Request" },
  { icon: FileText, label: "Estimate" },
  { icon: ClipboardCheck, label: "Job" },
  { icon: CalendarCheck, label: "Schedule" },
  { icon: Users, label: "Dispatch" },
  { icon: Route, label: "Route" },
  { icon: ListChecks, label: "On-site" },
  { icon: Receipt, label: "Invoice" },
  { icon: CreditCard, label: "Paid" },
];

export const LANES = [
  {
    tech: "Ray M.",
    initials: "RM",
    blocks: [
      { start: 1, span: 2, label: "Furnace", who: "Alvarez", tone: "green" },
      { start: 4, span: 2, label: "AC install", who: "Webb", tone: "blue" },
    ],
  },
  {
    tech: "Dee S.",
    initials: "DS",
    blocks: [
      { start: 2, span: 2, label: "Panel", who: "Ortiz", tone: "amber" },
      { start: 6, span: 2, label: "Estimate", who: "Northshore", tone: "violet" },
    ],
  },
  {
    tech: "Luis A.",
    initials: "LA",
    blocks: [
      { start: 1, span: 1, label: "Leak", who: "Brady", tone: "rose" },
      { start: 3, span: 3, label: "Water heater", who: "Chen", tone: "teal" },
      { start: 7, span: 2, label: "Follow-up", who: "Okonkwo", tone: "green" },
    ],
  },
];

export type ToneStyle = { bg: string; border: string; text: string };

export const TONE_FALLBACK: ToneStyle = {
  bg: "bg-emerald-50",
  border: "border-emerald-200",
  text: "text-emerald-800",
};

export const TONE_STYLES: Record<string, ToneStyle> = {
  green: TONE_FALLBACK,
  blue: { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-800" },
  amber: { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-800" },
  violet: { bg: "bg-violet-50", border: "border-violet-200", text: "text-violet-800" },
  rose: { bg: "bg-rose-50", border: "border-rose-200", text: "text-rose-800" },
  teal: { bg: "bg-teal-50", border: "border-teal-200", text: "text-teal-800" },
};

export const STACK = [
  {
    tool: "Field service software",
    note: "Jobber · ServiceTitan · Housecall Pro",
    range: "$100–$400/mo",
  },
  { tool: "Phone system", note: "Dialpad · RingCentral · Grasshopper", range: "$60–$150/mo" },
  { tool: "Email & SMS marketing", note: "Mailchimp · Podium · Textline", range: "$50–$300/mo" },
  { tool: "Review & reputation", note: "Birdeye · NiceJob", range: "$100–$300/mo" },
  { tool: "Forms, proposals, e-sign", note: "Jotform · DocuSign · PandaDoc", range: "$40–$150/mo" },
  { tool: "Reporting & dashboards", note: "Spreadsheets · Looker Studio", range: "$0–$100/mo" },
];

export const COMPARISON = [
  { label: "Online booking & requests", ops: true, leadli: true },
  { label: "Jobs, visits, dispatch board", ops: true, leadli: true },
  { label: "Route optimization", ops: true, leadli: true },
  { label: "Checklists, notes, timesheets", ops: true, leadli: true },
  { label: "Invoicing & payments", ops: true, leadli: true },
  { label: "Cloud phone system & call tracking", ops: false, leadli: true },
  { label: "Missed-call text back", ops: false, leadli: true },
  { label: "Email & SMS campaigns", ops: false, leadli: true },
  { label: "Pipelines, proposals, e-signature", ops: false, leadli: true },
  { label: "Review requests & reputation", ops: false, leadli: true },
  { label: "AI receptionist & voice agents", ops: false, leadli: true },
  { label: "One bill, one contact record", ops: false, leadli: true },
];

export const TRADES = [
  "HVAC",
  "Plumbing",
  "Electrical",
  "Landscaping & lawn",
  "Cleaning services",
  "Pest control",
  "Roofing",
  "Garage doors",
  "Pool & spa service",
  "Handyman",
  "Appliance repair",
  "Solar & generators",
];

export const SETUP = [
  {
    step: "Service areas & travel",
    body: "Where you go, what you charge to get there, and how much buffer a drive really needs.",
  },
  {
    step: "Staff & services",
    body: "Who can do what, how long it takes, and which add-ons belong on which job.",
  },
  {
    step: "Booking page & notifications",
    body: "The customer-facing page, request forms, and the texts that keep people informed.",
  },
  {
    step: "Dispatch, routes & invoicing",
    body: "The daily board, route optimization, checklists, timesheets, and getting paid.",
  },
];
