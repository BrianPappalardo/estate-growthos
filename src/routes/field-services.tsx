import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { DiscoveryModal } from "@/components/DiscoveryModal";
import { FieldServicesPage } from "@/components/verticals/FieldServicesPage";

export const Route = createFileRoute("/field-services")({
  component: FieldServicesRoute,
  head: () => ({
    meta: [
      {
        title: "Field Services Software for the Trades | Flying Leap Studio",
      },
      {
        name: "description",
        content:
          "Requests, estimates, jobs, dispatch, route optimization, checklists, timesheets, and payments in one system — plus the phone, marketing, and sales tools field service software never had.",
      },
      {
        property: "og:title",
        content: "Field Services | One Bill Instead of Five",
      },
      {
        property: "og:description",
        content:
          "Your dispatch board shouldn't live in three apps and a group text. Leadli Field Services runs the whole day, from the first ring to the last invoice.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],
  }),
});

function FieldServicesRoute() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <FieldServicesPage onOpenDiscovery={() => setOpen(true)} />
      <DiscoveryModal open={open} onOpenChange={setOpen} />
    </>
  );
}
