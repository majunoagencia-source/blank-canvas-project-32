import { createFileRoute } from "@tanstack/react-router";
import { culinaryCatalog } from "@/lib/culinary";
import { Home } from "@/components/site/Home";
import { publishedArticles, publicEditorialClient } from "@/lib/editorial";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  loader: async () => {
    const client = publicEditorialClient();
    const [editorial, courses, library, culinary] = await Promise.allSettled([
      publishedArticles(),
      // Counts and culinary catalog run independently in the same SSR request.
      client.from("courses").select("id", { count: "exact", head: true }).eq("published", true),
      client
        .from("library_items")
        .select("id", { count: "exact", head: true })
        .eq("published", true),
      culinaryCatalog(),
    ]);
    if (editorial.status !== "fulfilled") throw new Error("Revista indisponível.");
    return {
      ...editorial.value,
      culinary: culinary.status === "fulfilled" ? culinary.value : undefined,
      resources: {
        courses:
          courses.status === "fulfilled" && !courses.value.error ? courses.value.count : null,
        library:
          library.status === "fulfilled" && !library.value.error ? library.value.count : null,
      },
    };
  },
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
