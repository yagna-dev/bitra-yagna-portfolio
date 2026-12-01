import { createFileRoute } from "@tanstack/react-router";

import { PortfolioPage } from "@/components/PortfolioPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bitra Yagna Narayana | Software Developer" },
      {
        name: "description",
        content:
          "Portfolio of Bitra Yagna Narayana, Software Developer and B.Tech Computer Science & Engineering student in Chirala, AP.",
      },
      { property: "og:title", content: "Bitra Yagna Narayana | Software Developer" },
      {
        property: "og:description",
        content:
          "Explore the projects, skills, virtual internships, education, and certifications of Bitra Yagna Narayana.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});