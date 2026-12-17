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
          "You already use Leadli to market your business and close the sale. Now manage everything that comes after — custom objects, projects, tickets with SLAs, industry operations, loyalty and rewards, meeting rooms, and a staff of AI.",
      },
      {
        property: "og:title",
        content: "Leadli 2.0 is here | Flying Leap Studio",
      },
      {
        property: "og:description",
        content:
          "Everything after the sale is now in your account — projects, support tickets, industry operations, loyalty and rewards, meeting rooms, and seven AI teammates.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Leadli2Page,
});
