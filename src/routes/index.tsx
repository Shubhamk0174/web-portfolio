import { createFileRoute } from "@tanstack/react-router";

import { PortfolioPage } from "@/components/portfolio/portfolio-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shubham Kumar — Independent Designer & Developer" },
      {
        name: "description",
        content:
          "Selected web design and development work by Shubham Kumar. Thoughtful digital experiences, from first idea to final build.",
      },
      { property: "og:title", content: "Shubham Kumar — Independent Designer & Developer" },
      {
        property: "og:description",
        content: "Explore selected digital work and start a conversation about your next project.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});
