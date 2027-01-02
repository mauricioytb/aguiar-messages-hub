import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { MensagemCard } from "@/components/site/MensagemCard";
import { RecomendadorPregacoes } from "@/components/site/RecomendadorPregacoes";
import { SectionHeading } from "@/components/site/SectionHeading";
import { pregacoes } from "@/data/pregacoes";
import { mensagensQuery } from "@/lib/youtube-queries";

const URL_PAGINA = "https://mauricioaguiar.lovable.app/pregacoes";

const DESCRICAO =
  "Pregações do Pb. Maurício Aguiar, ministradas em congressos, simpósios e cultos. As pregações completas têm página própria, com os capítulos da mensagem e os textos bíblicos usados; as demais estão no canal.";

export const Route = createFileRoute("/pregacoes/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Pregações Completas — Pb. Maurício Aguiar" },
      { name: "description", content: DESCRICAO },
      { property: "og:title", content: "Pregações Completas — Pb. Maurício Aguiar" },
      { property: "og:description", content: DESCRICAO },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL_PAGINA },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL_PAGINA }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Pregações Completas — Pb. Maurício Aguiar",
          url: URL_PAGINA,
          description: DESCRICAO,
          inLanguage: "pt-BR",
          about: {
            "@type": "Person",
            name: "Maurício Aguiar",
            url: "https://mauricioaguiar.lovable.app/",
          },
          hasPart: pregacoes.map((p) => ({
            "@type": "VideoObject",
            name: p.titulo,
            url: `${URL_PAGINA}/${p.slug}`,
          })),
        }),
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(mensagensQuery),
  component: Pregacoes,
});

function Pregacoes() {
  const { data: mensagens } = useSuspenseQuery(mensagensQuery);

  // Uma pregação que já tem página no site não se repete na lista do canal:
  // o visitante veria o mesmo sermão duas vezes, e o link bom (a página, com
  // capítulos e textos) perderia o clique para o link cru do YouTube.
  const comPagina = new Set(pregacoes.map((p) => p.videoId));
  const noCanal = mensagens.filter((m) => !m.youtubeId || !comPagina.has(m.youtubeId));

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <SectionHeading
          as="h1"
          eyebrow="Pregações"
          title="Pregações"
          description={DESCRICAO}
        />

        <div className="mt-10">
          <RecomendadorPregacoes />
        </div>

        {pregacoes.length ? (
          <section className="mt-16">
            <h2 className="font-display text-2xl leading-tight text-foreground uppercase">
              Com página no site
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              A mensagem dividida em capítulos, com os textos bíblicos citados e o minuto de
              cada parte.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pregacoes.map((p) => {
                const ficha = [p.evento, p.local].filter(Boolean).join(" · ");
                return (
                  <Link
                    key={p.slug}
                    to="/pregacoes/$slug"
                    params={{ slug: p.slug }}
                    className="group flex flex-col rounded-lg border border-border/60 bg-card p-5 transition-colors hover:border-accent"
                  >
                    <h3 className="font-display text-xl leading-tight tracking-tight text-foreground uppercase transition-colors group-hover:text-accent">
                      {p.titulo}
                    </h3>
                    {ficha ? <p className="mt-2 text-sm text-muted-foreground">{ficha}</p> : null}
                    <p className="mt-4 text-xs font-semibold tracking-[0.14em] text-muted-foreground/70 uppercase">
                      {p.duracaoMin} min · {p.capitulos.length} capítulos
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        ) : null}

        {noCanal.length ? (
          <section className="mt-16">
            <h2 className="font-display text-2xl leading-tight text-foreground uppercase">
              No canal
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              As demais mensagens ministradas em cultos, congressos e conferências. Abrem no
              YouTube.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {noCanal.map((m) => (
                <MensagemCard key={m.id} mensagem={m} />
              ))}
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
    </div>
  );
}
