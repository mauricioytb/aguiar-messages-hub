import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { MensagemCard } from "@/components/site/MensagemCard";
import { RecomendadorPregacoes } from "@/components/site/RecomendadorPregacoes";
import { SectionHeading } from "@/components/site/SectionHeading";
import { mensagensQuery } from "@/lib/youtube-queries";

export const Route = createFileRoute("/mensagens")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Pregações Evangélicas — Pb. Maurício Aguiar" },
      {
        name: "description",
        content: "Assista às pregações evangélicas do Pb. Maurício Aguiar no YouTube e encontre uma mensagem do catálogo para sua dúvida ou tema.",
      },
      { property: "og:title", content: "Pregações Evangélicas — Pb. Maurício Aguiar" },
      {
        property: "og:description",
        content: "Pregações em vídeo do Pb. Maurício Aguiar. Explore o catálogo e encontre uma mensagem para assistir no YouTube.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mauricioaguiar.lovable.app/mensagens" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://mauricioaguiar.lovable.app/mensagens" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Pregações Evangélicas — Pb. Maurício Aguiar",
          url: "https://mauricioaguiar.lovable.app/mensagens",
          description:
            "Pregações e mensagens em vídeo do Pb. Maurício Aguiar, ministradas em cultos, congressos e conferências.",
          inLanguage: "pt-BR",
          about: {
            "@type": "Person",
            name: "Maurício Aguiar",
            jobTitle: "Pregador",
          },
        }),
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(mensagensQuery),
  component: Mensagens,
});

function Mensagens() {
  const { data: mensagens } = useSuspenseQuery(mensagensQuery);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <SectionHeading
          as="h1"
          eyebrow="Mensagens"
          title="Pregações"
          description="Uma seleção de mensagens ministradas em cultos, congressos e conferências."
        />
        <div className="mt-10">
          <RecomendadorPregacoes />
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mensagens.map((m) => (
            <MensagemCard key={m.id} mensagem={m} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
