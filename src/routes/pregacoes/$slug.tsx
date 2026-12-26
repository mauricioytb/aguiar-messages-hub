import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { SectionHeading } from "@/components/site/SectionHeading";
import {
  dataPorExtenso,
  duracaoISO,
  linkDoCapitulo,
  pregacaoPorSlug,
  tempoParaSegundos,
  type Pregacao,
} from "@/data/pregacoes";

const BASE = "https://mauricioaguiar.lovable.app";

/** Descricao da pagina: primeiro paragrafo real; so cai no texto padrao se nao houver. */
function descricaoDe(p: Pregacao): string {
  const primeiro = p.introducao[0];
  if (primeiro) {
    return primeiro.length > 155 ? `${primeiro.slice(0, 152).trimEnd()}...` : primeiro;
  }
  const onde = p.local ? `, em ${p.local}` : "";
  return `Pregação completa ${p.titulo}, ministrada pelo Pb. Maurício Aguiar${onde}. Assista na íntegra e veja os capítulos da mensagem.`;
}

export const Route = createFileRoute("/pregacoes/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const pregacao = pregacaoPorSlug(params.slug);
    if (!pregacao) throw notFound();
    return pregacao;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const p = loaderData;
    const url = `${BASE}/pregacoes/${p.slug}`;
    const titulo = `${p.titulo} | Pb. Maurício Aguiar`;
    const descricao = descricaoDe(p);

    return {
      meta: [
        { title: titulo },
        { name: "description", content: descricao },
        { property: "og:title", content: titulo },
        { property: "og:description", content: descricao },
        { property: "og:type", content: "video.other" },
        { property: "og:url", content: url },
        {
          property: "og:image",
          content: `https://i.ytimg.com/vi/${p.videoId}/maxresdefault.jpg`,
        },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: p.titulo,
            description: descricao,
            uploadDate: p.data,
            duration: duracaoISO(p.duracaoMin),
            thumbnailUrl: `https://i.ytimg.com/vi/${p.videoId}/maxresdefault.jpg`,
            embedUrl: `https://www.youtube.com/embed/${p.videoId}`,
            url,
            inLanguage: "pt-BR",
            author: {
              "@type": "Person",
              name: "Maurício Aguiar",
              url: `${BASE}/`,
            },
            ...(p.local ? { contentLocation: { "@type": "Place", name: p.local } } : {}),
            hasPart: p.capitulos.map((c) => ({
              "@type": "Clip",
              name: c.titulo,
              startOffset: tempoParaSegundos(c.tempo),
              url: linkDoCapitulo(p.videoId, c.tempo),
            })),
          }),
        },
      ],
    };
  },
  component: PaginaPregacao,
});

function PaginaPregacao() {
  const p = Route.useLoaderData();

  const ficha = [p.evento, p.local, dataPorExtenso(p.data), `${p.duracaoMin} min`].filter(Boolean);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-3xl px-5 py-16 md:py-24">
        <SectionHeading as="h1" eyebrow="Pregação" title={p.titulo} />

        {ficha.length > 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">{ficha.join(" · ")}</p>
        ) : null}

        <div className="mt-8 aspect-video overflow-hidden rounded-lg border border-border/60">
          <iframe
            src={`https://www.youtube.com/embed/${p.videoId}`}
            title={p.titulo}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
            className="h-full w-full"
          />
        </div>

        {p.introducao.length > 0 ? (
          <div className="mt-10 space-y-4">
            {p.introducao.map((paragrafo) => (
              <p key={paragrafo} className="text-base leading-relaxed text-foreground/90">
                {paragrafo}
              </p>
            ))}
          </div>
        ) : null}

        {p.topicos.length > 0 ? (
          <ul className="mt-6 space-y-2">
            {p.topicos.map((t) => (
              <li key={t} className="text-base leading-relaxed text-foreground/90">
                • {t}
              </li>
            ))}
          </ul>
        ) : null}

        {p.tema || p.textoBase ? (
          <div className="mt-8 space-y-1 text-sm text-muted-foreground">
            {p.tema ? (
              <p>
                <span className="font-semibold text-foreground/80">Tema:</span> {p.tema}
              </p>
            ) : null}
            {p.textoBase ? (
              <p>
                <span className="font-semibold text-foreground/80">Texto base:</span> {p.textoBase}
              </p>
            ) : null}
          </div>
        ) : null}

        {p.capitulos.length > 0 ? (
          <section className="mt-12">
            <h2 className="font-display text-2xl tracking-tight text-foreground uppercase">
              Capítulos
            </h2>
            <ol className="mt-5 divide-y divide-border/60 border-y border-border/60">
              {p.capitulos.map((c) => (
                <li key={`${c.tempo}-${c.titulo}`}>
                  <a
                    href={linkDoCapitulo(p.videoId, c.tempo)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex gap-4 py-3 transition-colors hover:text-accent"
                  >
                    <span className="shrink-0 font-mono text-sm text-muted-foreground tabular-nums">
                      {c.tempo}
                    </span>
                    <span className="text-base leading-snug text-foreground/90">{c.titulo}</span>
                  </a>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {p.textosCitados.length > 0 ? (
          <section className="mt-12">
            <h2 className="font-display text-2xl tracking-tight text-foreground uppercase">
              Textos citados
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/90">
              {p.textosCitados.join(" · ")}
            </p>
          </section>
        ) : null}

        <div className="mt-14">
          <Link
            to="/pregacoes"
            className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase transition-colors hover:text-accent"
          >
            ← Todas as pregações
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
