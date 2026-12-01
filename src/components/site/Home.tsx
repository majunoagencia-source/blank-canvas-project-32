import { Link } from "@tanstack/react-router";
import { BookOpen, FlaskConical, GraduationCap, Library, Utensils } from "lucide-react";
import { articles } from "@/content/articles";
import { images } from "@/content/images";
import { terms } from "@/content/dictionary";
import type { Article, ImageRef } from "@/content/types";

function Photo({ image, eager = false }: { image: ImageRef; eager?: boolean }) {
  return (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className="h-full w-full object-cover"
    />
  );
}

function Story({ article }: { article: Article }) {
  return (
    <article className="group">
      <Link to="/artigos/$slug" params={{ slug: article.slug }} className="block">
        <div className="aspect-[1.4] overflow-hidden">
          <Photo image={article.image} />
        </div>
        <p className="eyebrow mt-5 text-terracotta-strong">{article.kicker}</p>
        <h3 className="mt-2 text-3xl leading-[1.12] text-forest group-hover:underline decoration-1 underline-offset-4">
          {article.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">{article.dek}</p>
        <p className="mt-4 text-xs text-muted-foreground">
          {article.readingMinutes} min de leitura · Redação BASE
        </p>
      </Link>
    </article>
  );
}

export function Home({
  articles: published = [],
  featured = [],
  unavailable = false,
}: {
  articles?: Article[];
  featured?: Article[];
  unavailable?: boolean;
}) {
  const cover = featured[0] ?? articles[0]!;
  const ordered = [
    ...featured,
    ...published.filter((a) => !featured.some((f) => f.slug === a.slug)),
  ];
  const latest = ordered.length
    ? [...ordered, ...articles.filter((a) => !ordered.some((p) => p.slug === a.slug))].slice(0, 6)
    : articles.slice(1, 4);
  const history = articles[1]!;
  const science = articles[3]!;
  const table = articles[4]!;
  const column = articles[5]!;
  return (
    <main id="conteudo">
      {unavailable && (
        <p role="status" className="editorial-wrap mt-5 border-l-2 border-terracotta pl-4 text-sm">
          A revista ao vivo está temporariamente indisponível. A edição de apresentação continua
          acessível abaixo.
        </p>
      )}
      <div className="editorial-wrap">
        <div className="flex flex-wrap justify-between gap-2 py-5 text-xs uppercase tracking-[0.15em] text-muted-foreground">
          <p>Gastronomia. Cultura. Conhecimento.</p>
          <p>Brasil · Edição de apresentação</p>
        </div>
        <section aria-labelledby="capa-title" className="cover-grid">
          <div className="min-h-72 overflow-hidden md:min-h-[36rem]">
            <Photo image={cover.image} eager />
          </div>
          <div className="flex flex-col justify-center bg-cream p-7 sm:p-10 lg:p-12">
            <p className="eyebrow mb-6 text-terracotta-strong">Na capa · Cozinha brasileira</p>
            <h1
              id="capa-title"
              className="text-[2.8rem] leading-[0.98] text-forest sm:text-6xl lg:text-[4.6rem]"
            >
              {featured.length > 0 ? (
                cover.title
              ) : (
                <>
                  O sabor também
                  <br />é uma forma
                  <br />
                  de <em>memória.</em>
                </>
              )}
            </h1>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">{cover.dek}</p>
            <Link
              to="/artigos/$slug"
              params={{ slug: cover.slug }}
              className="editorial-button mt-8 self-start"
            >
              Ler a matéria de capa
            </Link>
            <p className="mt-7 text-xs text-muted-foreground">
              {cover.author} · {cover.readingMinutes} min de leitura
            </p>
          </div>
        </section>
        <div className="manifesto-strip">
          <span className="eyebrow shrink-0 text-terracotta-strong">Muito além da receita</span>
          <p className="font-serif text-2xl text-forest md:text-3xl">
            Antes de acender o fogo, acenda a curiosidade.
          </p>
          <BookOpen className="hidden shrink-0 text-gold lg:block" size={24} aria-hidden />
        </div>
        <section className="section-space" aria-labelledby="ultimas">
          <div className="section-heading">
            <div>
              <p className="eyebrow text-terracotta-strong">O que estamos lendo</p>
              <h2 id="ultimas">À mesa, as últimas histórias</h2>
            </div>
            <Link to="/busca" search={{ q: "" }} className="text-link">
              Explorar a revista
            </Link>
          </div>
          <div className="grid gap-10 md:grid-cols-3">
            {latest.map((article) => (
              <Story key={article.slug} article={article} />
            ))}
          </div>
        </section>
        <section
          id="receitas"
          className="section-space border-t border-border"
          aria-labelledby="receitas-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow text-terracotta-strong">Da teoria à bancada</p>
              <h2 id="receitas-title">Receitas para entender.</h2>
            </div>
            <Link to="/secao/$slug" params={{ slug: "receitas" }} className="text-link">
              Caderno de receitas
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:gap-14">
            <Link
              to="/receitas/$slug"
              params={{ slug: "pao-de-queijo-de-polvilho-escaldado" }}
              className="block aspect-[1.45]"
            >
              <Photo image={images.paoDeQueijo} />
            </Link>
            <div className="flex flex-col justify-center">
              <p className="eyebrow text-terracotta-strong">Quitandas & quitutes · Minas Gerais</p>
              <h3 className="mt-4 text-4xl leading-tight text-forest md:text-5xl">
                Pequeno no tamanho.
                <br />
                <em>Imenso na história.</em>
              </h3>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Pão de queijo de polvilho escaldado. Descubra o papel do amido, ajuste as porções e
                acompanhe cada etapa do preparo.
              </p>
              <div className="my-6 flex flex-wrap gap-5 border-y border-border py-4 text-sm">
                <span>55 minutos</span>
                <span>Dificuldade média</span>
                <span>4 porções</span>
              </div>
              <Link
                to="/receitas/$slug"
                params={{ slug: "pao-de-queijo-de-polvilho-escaldado" }}
                className="editorial-button self-start"
              >
                Abrir a receita
              </Link>
              <p className="mt-4 text-xs text-muted-foreground">
                Receita demonstrativa · contém leite e ovos
              </p>
            </div>
          </div>
        </section>
      </div>
      <section
        className="my-8 bg-forest py-16 text-forest-foreground md:py-24"
        aria-labelledby="lab-title"
      >
        <div className="editorial-wrap grid items-center gap-10 md:grid-cols-[1fr_1.1fr] md:gap-20">
          <div>
            <FlaskConical size={32} strokeWidth={1} className="mb-6 text-gold" aria-hidden />
            <p className="eyebrow text-gold">Laboratório BASE · Em desenvolvimento</p>
            <h2 id="lab-title" className="mt-5 text-4xl leading-[1.05] md:text-6xl">
              Toda boa pergunta
              <br />
              merece ir <em>ao fogo.</em>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-forest-foreground/80">
              Por que o pão de queijo cresce sem fermento? A ciência transforma gestos cotidianos em
              conhecimento.
            </p>
            <Link
              to="/artigos/$slug"
              params={{ slug: science.slug }}
              className="mt-8 inline-block border-b border-gold pb-2 text-sm"
            >
              Ler sobre a ciência do polvilho
            </Link>
          </div>
          <div>
            <div className="aspect-[1.4]">
              <Photo image={images.ingredientes} />
            </div>
            <p className="mt-4 text-xs text-forest-foreground/70">
              Ingredientes brasileiros, novas perguntas. Imagem ilustrativa.
            </p>
          </div>
        </div>
      </section>
      <div className="editorial-wrap">
        <section className="section-space" aria-labelledby="territorios-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow text-terracotta-strong">História, técnica & território</p>
              <h2 id="territorios-title">O Brasil que vive na cozinha.</h2>
            </div>
          </div>
          <div className="grid gap-12 md:grid-cols-[1.3fr_1fr]">
            <Story article={column} />
            <div className="flex flex-col justify-between gap-8 border-l border-border pl-7 md:pl-10">
              <div>
                <p className="eyebrow text-terracotta-strong">História da gastronomia</p>
                <h3 className="mt-3 text-3xl text-forest">O tempo é um ingrediente.</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  A posição da panela, a intensidade da brasa, a paciência de deixar apurar. Um
                  outro modo de medir o tempo.
                </p>
                <Link
                  to="/artigos/$slug"
                  params={{ slug: history.slug }}
                  className="text-link mt-5 inline-block"
                >
                  Ler sobre o fogão a lenha
                </Link>
              </div>
              <blockquote className="border-y border-border py-8 font-serif text-3xl italic leading-tight text-forest">
                “Entender uma cozinha é perceber por que ela escolheu um caminho.”
                <cite className="mt-4 block font-sans text-xs not-italic tracking-widest text-muted-foreground">
                  REDAÇÃO BASE
                </cite>
              </blockquote>
              <Link to="/secao/$slug" params={{ slug: "colunas" }} className="text-link">
                Conhecer as colunas da redação
              </Link>
            </div>
          </div>
        </section>
        <section className="section-space border-t border-border" aria-labelledby="mesa-title">
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
            <div>
              <p className="eyebrow text-terracotta-strong">Conversas à Mesa</p>
              <h2 id="mesa-title" className="mt-4 text-4xl leading-tight text-forest md:text-5xl">
                A cozinha começa
                <br />
                com <em>quem a faz.</em>
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Uma série dedicada às pessoas, aos caminhos e às escolhas por trás de cada prato.
                Conheça a proposta das futuras entrevistas da BASE.
              </p>
              <Link
                to="/artigos/$slug"
                params={{ slug: table.slug }}
                className="text-link mt-6 inline-block"
              >
                Conhecer a série
              </Link>
            </div>
            <div className="aspect-[1.45]">
              <Photo image={images.mesa} />
            </div>
          </div>
        </section>
        <section className="section-space border-t border-border" aria-labelledby="dict-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow text-terracotta-strong">Um vocabulário de sabores</p>
              <h2 id="dict-title">A cozinha, palavra por palavra.</h2>
            </div>
            <Link to="/dicionario" className="text-link">
              Explorar o dicionário
            </Link>
          </div>
          <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {terms.slice(0, 4).map((term) => (
              <Link
                key={term.slug}
                to="/dicionario/$slug"
                params={{ slug: term.slug }}
                className="border-t border-border py-6"
              >
                <p className="eyebrow text-terracotta-strong">{term.category}</p>
                <h3 className="my-3 text-3xl text-forest">{term.term}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{term.short}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <section className="bg-cream py-16 md:py-20" aria-labelledby="universo-title">
        <div className="editorial-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow text-terracotta-strong">O próximo capítulo</p>
              <h2 id="universo-title">Um universo de conhecimento.</h2>
            </div>
            <p className="text-sm text-muted-foreground">Em desenvolvimento</p>
          </div>
          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                slug: "academia",
                name: "Academia BASE",
                text: "Fundamentos, ciência, técnicas e gestão. Aprender a cozinha em profundidade, no seu tempo.",
                Icon: GraduationCap,
              },
              {
                slug: "biblioteca",
                name: "Biblioteca BASE",
                text: "Um acervo de materiais próprios e autorizados para estudar, consultar e ampliar repertórios.",
                Icon: Library,
              },
              {
                slug: "selecao",
                name: "Seleção BASE",
                text: "Utensílios e livros escolhidos por critérios editoriais. Curadoria para equipar boas ideias.",
                Icon: Utensils,
              },
            ].map(({ slug, name, text, Icon }) => (
              <Link
                to="/secao/$slug"
                params={{ slug }}
                key={slug}
                className="border-t border-forest/40 pt-6"
              >
                <Icon size={30} strokeWidth={1} className="text-forest" aria-hidden />
                <h3 className="mb-3 mt-5 text-3xl text-forest">{name}</h3>
                <p className="leading-relaxed text-muted-foreground">{text}</p>
                <span className="mt-5 inline-block text-xs uppercase tracking-widest text-terracotta-strong">
                  Conheça a proposta
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="editorial-wrap">
        <section
          className="section-space grid gap-12 md:grid-cols-2 md:gap-20"
          aria-label="Faça parte da BASE"
        >
          <div>
            <p className="eyebrow text-terracotta-strong">Cartas da cozinha</p>
            <h2 className="mt-4 text-4xl text-forest">
              Boas histórias
              <br />
              merecem continuar.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
              A newsletter da BASE reunirá leituras, descobertas e ideias para levar à cozinha.
            </p>
            <p className="mt-6 border-l-2 border-terracotta pl-4 text-sm text-muted-foreground">
              Inscrições em breve. Nenhum e-mail é coletado nesta edição de apresentação.
            </p>
          </div>
          <div className="border border-forest/30 p-8 md:p-10">
            <p className="eyebrow text-terracotta-strong">Clube BASE · Em breve</p>
            <h2 className="mt-4 text-4xl text-forest">
              Curiosidade é<br />o que nos reúne.
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Uma futura comunidade de aprendizagem, com conteúdos exclusivos, cursos e biblioteca
              digital.
            </p>
            <Link
              to="/secao/$slug"
              params={{ slug: "clube" }}
              className="text-link mt-6 inline-block"
            >
              Conhecer o Clube BASE
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
