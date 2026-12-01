import { createFileRoute } from "@tanstack/react-router";
import { ShoppingList } from "@/components/site/ShoppingList";
export const Route = createFileRoute("/compras")({
  validateSearch: (s: Record<string, unknown>) => ({
    r: typeof s["r"] === "string" ? s["r"].slice(0, 4000) : "",
  }),
  head: () => ({
    meta: [{ title: "Lista de compras — BASE" }, { name: "robots", content: "noindex" }],
  }),
  component: ShoppingPage,
});
function ShoppingPage() {
  return <ShoppingList initialRecipes={Route.useSearch().r} />;
}
