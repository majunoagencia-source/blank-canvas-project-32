import { createFileRoute } from "@tanstack/react-router";
import { kindLabel, search } from "@/lib/search";
import { ResultLink } from "@/components/site/ResultLink";
export const Route = createFileRoute("/busca")({
  validateSearch: (s: Record<string, unknown>) => ({ q: typeof s["q"] === "string" ? s["q"] : "" }),
  head: () => ({
    meta: [
      { title: "Busca — BASE" },
      { name: "description", content: "Busca nos conteúdos da BASE." },
      { property: "og:title", content: "Busca — BASE" },
      { property: "og:description", content: "Busca nos conteúdos da BASE." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Busca,
});
function Busca() {
  const { q } = Route.useSearch();
  const results = search(q);
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-5xl">Busca</h1>
      <form className="mt-8" action="/busca">
        <label htmlFor="q" className="sr-only">
          Termo
        </label>
        <input
          id="q"
          name="q"
          defaultValue={q}
          className="w-full border-b border-foreground/40 bg-transparent py-2 font-serif text-2xl focus:outline-hidden"
          placeholder="Buscar"
        />
      </form>
      {q && (
        <p className="mt-6 text-sm text-muted-foreground">
          {results.length} resultado(s) para “{q}”.
        </p>
      )}
      <ul className="mt-6 divide-y divide-border">
        {results.map((r) => (
          <li key={r.kind + r.slug}>
            <ResultLink result={r} className="block py-4">
              <span className="eyebrow text-terracotta-strong">{kindLabel[r.kind]}</span>
              <span className="block font-serif text-2xl">{r.title}</span>
              <span className="text-sm text-muted-foreground">{r.summary}</span>
            </ResultLink>
          </li>
        ))}
      </ul>
    </main>
  );
}
