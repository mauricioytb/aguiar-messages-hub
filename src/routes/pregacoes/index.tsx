import { createFileRoute, Link } from "@tanstack/react-router";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { SectionHeading } from "@/components/site/SectionHeading";
import { pregacoes } from "@/data/pregacoes";

const URL_PAGINA = "https://mauricioaguiar.lovable.app/pregacoes";

const DESCRICAO =
  "Pregações completas do Pb. Maurício Aguiar, ministradas em congressos, simpósios e cultos. Cada página traz os capítulos da mensagem e os textos bíblicos usados.";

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
  component: Pregacoes,
});

function Pregacoes() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <SectionHeading
          as="h1"
          eyebrow="Pregações"
          title="Pregações completas"
          description={DESCRICAO}
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pregacoes.map((p) => {
            const ficha = [p.evento, p.local].filter(Boolean).join(" · ");
            return (
              <Link
                key={p.slug}
                to="/pregacoes/$slug"
                params={{ slug: p.slug }}
                className="group flex flex-col rounded-lg border border-border/60 bg-card p-5 transition-colors hover:border-accent"
              >
                <h2 className="font-display text-xl leading-tight tracking-tight text-foreground uppercase transition-colors group-hover:text-accent">
                  {p.titulo}
                </h2>
                {ficha ? <p className="mt-2 text-sm text-muted-foreground">{ficha}</p> : null}
                <p className="mt-4 text-xs font-semibold tracking-[0.14em] text-muted-foreground/70 uppercase">
                  {p.duracaoMin} min · {p.capitulos.length} capítulos
                </p>
              </Link>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
