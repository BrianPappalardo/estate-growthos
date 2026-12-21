import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { DiscoveryModal } from "@/components/DiscoveryModal";
import { ProfessionalServicesPage } from "@/components/verticals/ProfessionalServicesPage";

export const Route = createFileRoute("/professional-services")({
  component: ProfessionalServicesRoute,
  head: () => ({
    meta: [
      {
        title: "Professional Services Systems | Flying Leap Studio",
      },
      {
        name: "description",
        content:
          "For consultancies, advisory firms, agencies, and professional service teams: we fix the path from first inquiry to signed engagement, then wire the marketing and sales tools around it.",
      },
      {
        property: "og:title",
        content: "Professional Services | Start Closest to the Money",
      },
      {
        property: "og:description",
        content:
          "A hundred inquiries, seventeen signed engagements. We close the gaps between them — speed to lead, follow-up that doesn't quit, and one record from first touch to signature.",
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

function ProfessionalServicesRoute() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ProfessionalServicesPage onOpenDiscovery={() => setOpen(true)} />
      <DiscoveryModal open={open} onOpenChange={setOpen} />
    </>
  );
}
