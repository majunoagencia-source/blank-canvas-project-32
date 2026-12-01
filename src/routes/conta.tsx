import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/conta")({
  head: () => ({
    meta: [
      { title: "Conta — BASE" },
      { name: "description", content: "Área de membros da BASE, prevista para a Fase 3." },
      { property: "og:title", content: "Conta — BASE" },
      { property: "og:description", content: "Área de membros prevista." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <main className="mx-auto max-w-2xl px-5 py-20 text-center">
      <h1 className="text-5xl">Conta</h1>
      <p className="mt-6 text-muted-foreground">
        O acesso de membros ainda não existe. Ele chega na Fase 3, com cadastro, perfis e permissões
        verificadas no servidor.
      </p>
    </main>
  ),
});
