import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { DevocionalCard } from "@/components/site/DevocionalCard";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { SectionHeading } from "@/components/site/SectionHeading";
import { devocionaisQuery } from "@/lib/youtube-queries";

export const Route = createFileRoute("/devocionais")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Devocionais Bíblicos — Pb. Maurício Aguiar" },
      {
        name: "description",
        content:
          "Assista aos devocionais do Pb. Maurício Aguiar: mensagens curtas em vídeo para fortalecer a fé no dia a dia.",
      },
      { property: "og:title", content: "Devocionais Bíblicos — Pb. Maurício Aguiar" },
      {
        property: "og:description",
        content:
          "Mensagens curtas em vídeo do Pb. Maurício Aguiar para fortalecer a fé no dia a dia. Assista no YouTube.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mauricioaguiar.lovable.app/devocionais" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://mauricioaguiar.lovable.app/devocionais" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Devocionais Bíblicos — Pb. Maurício Aguiar",
          url: "https://mauricioaguiar.lovable.app/devocionais",
          description: "Devocionais bíblicos em vídeo do Pb. Maurício Aguiar para fortalecer a fé no dia a dia. Assista no YouTube.",
          inLanguage: "pt-BR",
          about: {
            "@type": "Person",
            name: "Maurício Aguiar",
            url: "https://mauricioaguiar.lovable.app/",
          },
        }),
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(devocionaisQuery),
  component: Devocionais,
});

function Devocionais() {
  const { data: devocionais } = useSuspenseQuery(devocionaisQuery);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <SectionHeading
          as="h1"
          eyebrow="Devocionais"
          title="Devocionais em vídeo"
          description="Mensagens curtas para o seu dia a dia. Clique para assistir direto no YouTube."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {devocionais.map((d) => (
            <DevocionalCard key={d.id} devocional={d} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
