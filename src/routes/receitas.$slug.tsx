import { useState } from "react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { getRecipe } from "@/content/recipes";
import { clampServings, formatQuantity, scaleQuantity } from "@/lib/scale";
export const Route = createFileRoute("/receitas/$slug")({
  loader: ({ params }) => { const r = getRecipe(params.slug); if (!r) throw notFound(); return r; },
  head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.title} — BASE` : "Receita — BASE" }, { name: "description", content: loaderData?.dek ?? "" }, { property: "og:title", content: loaderData?.title ?? "BASE" }, { property: "og:description", content: loaderData?.dek ?? "" }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }] }),
  notFoundComponent: () => <main className="p-20 text-center">Receita não encontrada.</main>,
  errorComponent: () => <main className="p-20 text-center">Erro ao carregar.</main>,
  component: RecipePage,
});
function RecipePage() {
  const r = Route.useLoaderData();
  const [servings, setServings] = useState(r.baseServings);
  const [done, setDone] = useState<Record<string, boolean>>({});
  return (
    <main className="mx-auto max-w-4xl px-5 py-12">
      <p className="eyebrow text-terracotta-strong">Receita demonstrativa · {r.origin}</p>
      <h1 className="mt-4 text-4xl md:text-6xl">{r.title}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{r.dek}</p>
      <img src={r.image.src} alt={r.image.alt} width={r.image.width} height={r.image.height} className="mt-8 h-auto w-full" />
      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <section aria-labelledby="ing"><h2 id="ing" className="text-3xl">Ingredientes</h2>
          <div className="mt-4 flex items-center gap-3"><button type="button" className="border px-3 py-1" aria-label="Menos porções" onClick={() => setServings((s) => clampServings(s - 1))}>−</button><span aria-live="polite">{servings} porções</span><button type="button" className="border px-3 py-1" aria-label="Mais porções" onClick={() => setServings((s) => clampServings(s + 1))}>+</button></div>
          <ul className="mt-4 divide-y divide-border">{r.ingredients.map((i) => <li key={i.id} className="py-2"><strong>{formatQuantity(scaleQuantity(i, r.baseServings, servings), i.unit)}</strong> {i.name}{i.note ? ` (${i.note})` : ""}</li>)}</ul>
        </section>
        <section aria-labelledby="modo"><h2 id="modo" className="text-3xl">Modo de preparo</h2>
          <ol className="mt-4 space-y-4">{r.steps.map((s, n) => <li key={s.id}><label className="flex gap-3"><input type="checkbox" checked={!!done[s.id]} onChange={(e) => setDone((d) => ({ ...d, [s.id]: e.target.checked }))} className="mt-1.5" /><span className={done[s.id] ? "line-through opacity-60" : ""}>{n + 1}. {s.text}</span></label></li>)}</ol>
          <ul className="mt-8 text-sm text-muted-foreground">{r.notes.map((n) => <li key={n}>{n}</li>)}</ul>
        </section>
      </div>
    </main>
  );
}
