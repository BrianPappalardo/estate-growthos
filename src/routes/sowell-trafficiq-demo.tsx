import { createFileRoute } from "@tanstack/react-router";
import { TrafficIqDemoPage } from "@/components/home/TrafficIqDemoPage";

export const Route = createFileRoute("/sowell-trafficiq-demo")({
  head: () => ({
    meta: [
      {
        title: "Advisor Recruiting with Traffic IQ | Flying Leap Studio",
      },
      {
        name: "description",
        content:
          "What Traffic IQ can see today, who needs attention, and how a qualified prospect reaches an owner and a next step. A presenter walkthrough for advisor recruiting.",
      },
      {
        property: "og:title",
        content: "Advisor Recruiting with Traffic IQ",
      },
      {
        property: "og:description",
        content:
          "What we can see today, who needs attention, and how that person reaches the team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TrafficIqDemoPage,
});
