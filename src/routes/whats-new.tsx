import { createFileRoute } from "@tanstack/react-router";
import { Leadli2Page } from "@/components/home/Leadli2Page";

export const Route = createFileRoute("/whats-new")({
  head: () => ({
    meta: [
      {
        title: "Leadli 2.0 is here | What's new | Flying Leap Studio",
      },
      {
        name: "description",
        content:
          "The work after the sale is still the business. The same automation that lands a new client now runs your projects, support queue, industry operations, meeting rooms, and a staff of AI.",
      },
      {
        property: "og:title",
        content: "Leadli 2.0 is here | Flying Leap Studio",
      },
      {
        property: "og:description",
        content:
          "The work after the sale is still the business — projects, support tickets, industry operations, loyalty and rewards, meeting rooms, and seven AI teammates, all in your account.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Leadli2Page,
});
