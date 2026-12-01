import { createFileRoute, notFound } from "@tanstack/react-router";
import { getRecipe } from "@/content/recipes";
import { KitchenMode } from "@/components/site/KitchenMode";
export const Route = createFileRoute("/cozinha/$slug")({
  loader: ({ params }) => {
    const recipe = getRecipe(params.slug);
    if (!recipe) throw notFound();
    return recipe;
  },
  head: () => ({
    meta: [{ title: "Modo Cozinha — BASE" }, { name: "robots", content: "noindex" }],
  }),
  component: KitchenPage,
});
function KitchenPage() {
  return <KitchenMode recipe={Route.useLoaderData()} />;
}
