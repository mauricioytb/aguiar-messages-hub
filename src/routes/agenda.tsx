import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Clock, MapPin } from "lucide-react";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { SectionHeading } from "@/components/site/SectionHeading";
import { agenda, site, type EventoAgenda } from "@/data/site";

export const Route = createFileRoute("/agenda")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Agenda — Pb. Maurício Aguiar" },
      {
        name: "description",
        content:
          "Acompanhe a agenda do Pb. Maurício Aguiar e fale pelo WhatsApp para convidá-lo para cultos, congressos, festividades e eventos.",
      },
      { property: "og:title", content: "Agenda — Pb. Maurício Aguiar" },
      {
        property: "og:description",
        content:
          "Próximos eventos do Pb. Maurício Aguiar e contato pelo WhatsApp para convites e ministrações.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mauricioaguiar.lovable.app/agenda" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://mauricioaguiar.lovable.app/agenda" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Agenda — Pb. Maurício Aguiar",
          url: "https://mauricioaguiar.lovable.app/agenda",
          description:
            "Agenda do Pb. Maurício Aguiar e contato pelo WhatsApp para convites e ministrações.",
          inLanguage: "pt-BR",
        }),
      },
    ],
  }),
  component: Agenda,
});

const eventos: EventoAgenda[] = agenda;

const paraDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y ?? 1970, (m ?? 1) - 1, d ?? 1);
};

const formatarPeriodo = (evento: EventoAgenda) => {
  const inicio = paraDate(evento.data);
  const fim = evento.dataFim ? paraDate(evento.dataFim) : null;

  const dia = String(inicio.getDate()).padStart(2, "0");
  const mes = inicio.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");

  if (!fim) {
    return {
      dia,
      mes,
      extenso: inicio.toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "numeric",
        month: "long",
      }),
      periodo: false,
    };
  }

  const diaFim = String(fim.getDate()).padStart(2, "0");
  const mesmoMes = inicio.getMonth() === fim.getMonth();
  const consecutivos = mesmoMes && fim.getDate() - inicio.getDate() === 1;
  const mesPorExtenso = (data: Date) => data.toLocaleDateString("pt-BR", { month: "long" });

  let extenso: string;
  if (consecutivos) {
    extenso = `${inicio.getDate()} e ${fim.getDate()} de ${mesPorExtenso(inicio)}`;
  } else if (mesmoMes) {
    extenso = `de ${inicio.getDate()} a ${fim.getDate()} de ${mesPorExtenso(inicio)}`;
  } else {
    extenso = `de ${inicio.getDate()} de ${mesPorExtenso(inicio)} a ${fim.getDate()} de ${mesPorExtenso(fim)}`;
  }

  return {
    dia: mesmoMes ? `${dia}-${diaFim}` : dia,
    mes,
    extenso,
    periodo: true,
  };
};

function Agenda() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <SectionHeading
          as="h1"
          eyebrow="Agenda"
          title="Próximos eventos"
          description="Confira onde o Pb. Maurício Aguiar estará ministrando. Para convidar, fale pelo WhatsApp."
        />

        <div className="mt-10 space-y-4">
          {eventos.map((e) => {
            const { dia, mes, extenso, periodo } = formatarPeriodo(e);
            return (
              <article
                key={e.id}
                className="flex flex-col gap-4 rounded-xl border border-border/60 bg-card p-5 shadow-[var(--shadow-soft)] sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-4 sm:w-56 sm:shrink-0">
                  <div className="flex h-16 w-16 flex-col items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <span
                      className={`font-display leading-none ${periodo ? "text-lg" : "text-2xl"}`}
                    >
                      {dia}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-widest">
                      {mes}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    <CalendarDays size={14} className="mr-1 inline -mt-0.5 text-accent" />
                    {extenso}
                  </p>
                </div>

                <div className="flex-1">
                  <h3 className="font-display text-xl leading-tight tracking-wide text-foreground uppercase">
                    {e.titulo}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin size={15} className="shrink-0 text-accent" />
                    {e.local ? `${e.local} — ${e.cidade}` : e.cidade}
                  </p>
                  {e.endereco ? (
                    <p className="mt-1 pl-[21px] text-sm text-muted-foreground">{e.endereco}</p>
                  ) : null}
                  {e.hora ? (
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Clock size={15} className="shrink-0 text-accent" />
                      Início às {e.hora}
                    </p>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 rounded-xl border border-border/60 bg-secondary/40 p-6 text-center md:p-10">
          <h2 className="font-display text-2xl leading-tight tracking-tight text-foreground uppercase sm:text-3xl">
            Convide para o seu evento
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
            Agendas abertas para cultos, congressos, festividades e eventos. Consulte a
            disponibilidade da sua data diretamente pelo WhatsApp.
          </p>
          <a
            href={site.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold tracking-wide text-primary-foreground uppercase transition-opacity hover:opacity-90"
          >
            {site.whatsappNumero}
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
