import { createFileRoute, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import bodyHtml from "../content/portfolio-body.html?raw";
import portfolioCss from "../portfolio.css?url";
import { initPortfolio } from "../lib/portfolio";
import { getPortfolioPageTitle, isPortfolioPageId } from "../lib/portfolio-pages";

export const Route = createFileRoute("/{-$section}")({
  beforeLoad: ({ params }) => {
    if (params.section && !isPortfolioPageId(params.section)) {
      throw notFound();
    }
  },
  head: ({ params }) => ({
    meta: [
      { title: getPortfolioPageTitle(params.section) },
      {
        name: "description",
        content:
          "Portfolio of Nunna Sivateja — Full-Stack Developer with 2.6 years of experience in Angular, Node.js, and MongoDB, building RAG pipelines and machine learning systems.",
      },
      { property: "og:title", content: getPortfolioPageTitle(params.section) },
      {
        property: "og:description",
        content: "Explore Sivateja Nunna’s full-stack development experience, projects, and applied AI work.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#16171c" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
      { rel: "stylesheet", href: portfolioCss },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    initPortfolio();
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />;
}
