import { createFileRoute, Link } from "@tanstack/react-router";

import { DiaCard } from "@/components/site/DiaCard";
import { CalendarioPalavra } from "@/components/site/CalendarioPalavra";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Paragrafos } from "@/components/site/Paragrafos";
import { SectionHeading } from "@/components/site/SectionHeading";
import { arteDoDia } from "@/lib/compartilhar";
import { dataPorExtenso, dias, diaDaSemana, diaDeHoje, hojeNoBrasil } from "@/data/devocional";

const URL_PAGINA = "https://mauricioaguiar.lovable.app/palavra-de-cada-dia";

const DESCRICAO =
  "Palavra de Cada Dia: a meditação diária do Pb. Maurício Aguiar. Um texto curto, um versículo e um conselho para o seu dia.";

export const Route = createFileRoute("/palavra-de-cada-dia/")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { mes?: string } =>
    typeof search["mes"] === "string" ? { mes: search["mes"] } : {},
  // O dia de hoje sai do loader, e nao do componente, para o servidor e o
  // navegador renderizarem a mesma data.
  loader: () => ({ hoje: hojeNoBrasil() }),
  head: ({ loaderData }) => {
    // A previa do indice e a arte da leitura corrente: assim o link da secao
    // inteira chega com imagem, e com a imagem do dia em que foi colado.
    const dia = loaderData ? diaDeHoje(loaderData.hoje) : undefined;
    const imagem = dia
      ? `https://mauricioaguiar.lovable.app${arteDoDia(dia.data, "og")}`
      : undefined;

    return {
      meta: [
        { title: "Palavra de Cada Dia — Pb. Maurício Aguiar" },
        { name: "description", content: DESCRICAO },
        { property: "og:title", content: "Palavra de Cada Dia — Pb. Maurício Aguiar" },
        { property: "og:description", content: DESCRICAO },
        { property: "og:type", content: "website" },
        { property: "og:url", content: URL_PAGINA },
        ...(imagem
          ? [
              { property: "og:image", content: imagem },
              { property: "og:image:width", content: "1200" },
              { property: "og:image:height", content: "630" },
              { name: "twitter:image", content: imagem },
            ]
          : []),
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: URL_PAGINA }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Palavra de Cada Dia — Pb. Maurício Aguiar",
            url: URL_PAGINA,
            description: DESCRICAO,
            inLanguage: "pt-BR",
            about: {
              "@type": "Person",
              name: "Maurício Aguiar",
              url: "https://mauricioaguiar.lovable.app/",
            },
            hasPart: dias.map((d) => ({
              "@type": "Article",
              headline: d.titulo,
              datePublished: d.data,
              url: `${URL_PAGINA}/${d.data}`,
            })),
          }),
        },
      ],
    };
  },
  component: PalavraDeCadaDia,
});

function PalavraDeCadaDia() {
  const { hoje } = Route.useLoaderData();
  const { mes } = Route.useSearch();
  const destaque = diaDeHoje(hoje);
  const arquivo = dias.filter((d) => d.data !== destaque?.data);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <p className="text-xs font-semibold tracking-[0.28em] text-accent uppercase">
          Devocionais / Palavra de Cada Dia
        </p>

        {destaque ? (
          <section
            style={{ background: "var(--gradient-hero)" }}
            className="mt-5 grid gap-8 rounded-2xl p-8 text-primary-foreground md:grid-cols-[1.25fr_0.85fr] md:items-center md:p-10"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-primary-foreground/70 uppercase">
                {diaDaSemana(destaque.data)}, {dataPorExtenso(destaque.data)}
              </p>
              <p className="mt-4 font-display text-4xl leading-[0.95] tracking-tight uppercase sm:text-5xl">
                Palavra de
                <br />
                cada dia<span className="text-accent">.</span>
              </p>
              <h1 className="mt-6 text-xl leading-tight font-bold sm:text-2xl">
                {destaque.titulo}
              </h1>
              <Paragrafos
                paragrafos={destaque.corpo.slice(0, 1)}
                className="mt-3 line-clamp-3 text-sm leading-relaxed text-primary-foreground/80"
              />
              <Link
                to="/palavra-de-cada-dia/$data"
                params={{ data: destaque.data }}
                className="mt-7 inline-flex items-center gap-4 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
              >
                Ler devocional <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            <figure className="border-t border-primary-foreground/25 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-7">
              <blockquote className="font-display text-2xl leading-tight tracking-wide uppercase sm:text-3xl">
                {destaque.versiculo}
              </blockquote>
              <figcaption className="mt-4 text-xs font-semibold tracking-[0.18em] text-primary-foreground/70 uppercase">
                {destaque.referencia}
              </figcaption>
            </figure>
          </section>
        ) : null}

        <CalendarioPalavra hoje={hoje} inicial={destaque?.data ?? hoje} mes={mes} />

        {arquivo.length > 0 ? (
          <section className="mt-16">
            <SectionHeading eyebrow="Arquivo" title="Leituras anteriores" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {arquivo.map((dia) => (
                <DiaCard key={dia.data} dia={dia} />
              ))}
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
    </div>
  );
}
