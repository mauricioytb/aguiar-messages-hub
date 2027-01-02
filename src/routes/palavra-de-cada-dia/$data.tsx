import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { CompartilharPalavra } from "@/components/site/CompartilharPalavra";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Paragrafos } from "@/components/site/Paragrafos";
import { arteDoDia } from "@/lib/compartilhar";
import {
  dataPorExtenso,
  dias,
  diaDaSemana,
  diaPorData,
  paragrafoEmTexto,
  type Dia,
} from "@/data/devocional";

const BASE = "https://mauricioaguiar.lovable.app";

/** Descricao da pagina: o primeiro paragrafo do dia, cortado. */
function descricaoDe(dia: Dia): string {
  const primeiro = dia.corpo[0];
  if (!primeiro) return `${dia.titulo} — devocional do Pb. Maurício Aguiar.`;
  const texto = paragrafoEmTexto(primeiro);
  return texto.length > 155 ? `${texto.slice(0, 152).trimEnd()}...` : texto;
}

export const Route = createFileRoute("/palavra-de-cada-dia/$data")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const dia = diaPorData(params.data);
    if (!dia) throw notFound();
    // `dias` vem do mais novo para o mais antigo.
    const i = dias.indexOf(dia);
    return {
      dia,
      maisNovo: i > 0 ? dias[i - 1] : undefined,
      maisAntigo: dias[i + 1],
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { dia } = loaderData;
    const url = `${BASE}/palavra-de-cada-dia/${dia.data}`;
    // A previa de link e a arte do proprio dia, gerada junto com o texto.
    // Sem ela, o link colado no WhatsApp vai sem imagem -- e e no WhatsApp
    // que esse publico repassa as coisas.
    const imagem = `${BASE}${arteDoDia(dia.data, "og")}`;
    const titulo = `${dia.titulo} | Palavra de Cada Dia — Pb. Maurício Aguiar`;
    const descricao = descricaoDe(dia);

    return {
      meta: [
        { title: titulo },
        { name: "description", content: descricao },
        { property: "og:title", content: titulo },
        { property: "og:description", content: descricao },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: imagem },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: `${dia.titulo} — ${dia.referencia}` },
        { property: "article:published_time", content: dia.data },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: imagem },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: dia.titulo,
            description: descricao,
            datePublished: dia.data,
            url,
            image: imagem,
            inLanguage: "pt-BR",
            isPartOf: {
              "@type": "CollectionPage",
              name: "Palavra de Cada Dia",
              url: `${BASE}/palavra-de-cada-dia`,
            },
            author: {
              "@type": "Person",
              name: "Maurício Aguiar",
              url: `${BASE}/`,
            },
            ...(dia.tema.length > 0 ? { keywords: dia.tema.join(", ") } : {}),
          }),
        },
      ],
    };
  },
  component: DiaDoDevocional,
});

/** Titulo de uma das secoes de fim de pagina. */
function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="font-display text-lg tracking-wide text-foreground uppercase">{titulo}</h2>
      <div className="mt-2 space-y-4 text-base leading-[1.75] text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

function DiaDoDevocional() {
  const { dia, maisNovo, maisAntigo } = Route.useLoaderData();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="flex items-start justify-between gap-6">
          <div>
            <Link
              to="/palavra-de-cada-dia"
              className="text-xs font-semibold tracking-[0.28em] text-accent uppercase transition-opacity hover:opacity-70"
            >
              Palavra de Cada Dia
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">
              {diaDaSemana(dia.data)}, {dataPorExtenso(dia.data)}
            </p>
          </div>
          <p className="shrink-0 text-right font-display text-3xl leading-none text-primary uppercase">
            {dia.data.slice(8)}
            <span className="mt-1 block text-xs tracking-[0.18em] text-muted-foreground">
              {dataPorExtenso(dia.data).split(" de ")[1]?.slice(0, 3)} {dia.data.slice(0, 4)}
            </span>
          </p>
        </div>

        <hr className="mt-6 border-border/60" />

        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_240px]">
          <article>
            <h1 className="font-display text-3xl leading-[0.95] tracking-tight text-foreground uppercase sm:text-4xl">
              {dia.titulo}
            </h1>

            <figure className="mt-7 rounded-lg border-l-4 border-accent bg-secondary p-5">
              <blockquote className="text-lg leading-snug text-primary italic">
                &ldquo;{dia.versiculo}&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                {dia.referencia}
              </figcaption>
            </figure>

            <div className="mt-7 space-y-5 text-base leading-[1.8] text-foreground/90">
              <Paragrafos paragrafos={dia.corpo} />
            </div>

            {dia.conselho.length > 0 ? (
              <Secao titulo="Conselho para o seu dia">
                <Paragrafos paragrafos={dia.conselho} />
              </Secao>
            ) : null}

            {dia.acao.length > 0 ? (
              <Secao titulo="Para fazer hoje">
                <Paragrafos paragrafos={dia.acao} />
              </Secao>
            ) : null}

            {dia.oracao.length > 0 ? (
              <Secao titulo="Oração">
                <Paragrafos paragrafos={dia.oracao} />
              </Secao>
            ) : null}
          </article>

          <aside className="self-start border-t border-border/60 pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-6">
            {dia.leitura ? (
              <>
                <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                  Leitura bíblica
                </p>
                <p className="mt-2 font-display text-xl leading-tight tracking-wide text-foreground uppercase">
                  {dia.leitura}
                </p>
              </>
            ) : null}

            {dia.bloco ? (
              <>
                <hr className="my-6 border-border/60" />
                <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                  Bloco
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{dia.bloco}</p>
              </>
            ) : null}

            <hr className="my-6 border-border/60" />
            <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
              Devocionais em vídeo
            </p>
            <Link
              to="/devocionais"
              className="mt-2 inline-block text-sm font-semibold text-accent transition-opacity hover:opacity-70"
            >
              Ver mensagens &rarr;
            </Link>
          </aside>
        </div>

        <CompartilharPalavra dia={dia} />

        {maisNovo || maisAntigo ? (
          <nav className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-6">
            {maisAntigo ? (
              <Link
                to="/palavra-de-cada-dia/$data"
                params={{ data: maisAntigo.data }}
                className="text-sm font-semibold text-accent transition-opacity hover:opacity-70"
              >
                &larr; {maisAntigo.titulo}
              </Link>
            ) : (
              <span />
            )}
            {maisNovo ? (
              <Link
                to="/palavra-de-cada-dia/$data"
                params={{ data: maisNovo.data }}
                className="text-sm font-semibold text-accent transition-opacity hover:opacity-70"
              >
                {maisNovo.titulo} &rarr;
              </Link>
            ) : null}
          </nav>
        ) : null}
      </main>
      <Footer />
    </div>
  );
}
