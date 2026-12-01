import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/site/Home";
import { publishedArticles } from "@/lib/editorial";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  loader: () => publishedArticles(),
  head: () => ({
    meta: [
      { title: "BASE — Portal Gastronômico | Conhecimento à mesa" },
      {
        name: "description",
        content:
          "Histórias, técnicas e ciência para entender a cozinha. Conheça a edição de apresentação da BASE, portal de conhecimento gastronômico brasileiro.",
      },
      { property: "og:title", content: "BASE — Para quem quer entender a cozinha" },
      {
        property: "og:description",
        content: "Gastronomia, cultura e conhecimento. Uma nova forma de olhar para a cozinha.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: HomePage,
});
function HomePage() {
  return <Home {...Route.useLoaderData()} />;
}

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
