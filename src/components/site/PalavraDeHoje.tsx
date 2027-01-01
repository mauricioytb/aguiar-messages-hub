import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";

import {
  dataPorExtenso,
  diaDaSemana,
  diaDeHoje,
  paragrafoEmTexto,
} from "@/data/devocional";

/**
 * Chamada da leitura do dia na home. E o primeiro bloco depois do hero porque
 * boa parte das visitas chega das redes sociais e precisa de um destino de
 * leitura logo, antes dos videos.
 *
 * `hoje` vem do loader da rota (AAAA-MM-DD no fuso de Brasilia) para o servidor
 * e o navegador renderizarem a mesma data.
 */
export function PalavraDeHoje({ hoje }: { hoje: string }) {
  const dia = diaDeHoje(hoje);
  if (!dia) return null;

  const ehDeHoje = dia.data === hoje;
  const primeiro = dia.corpo[0];
  const semana = diaDaSemana(dia.data);
  const porExtenso = dataPorExtenso(dia.data);

  return (
    <section
      id="palavra-de-hoje"
      className="scroll-mt-20 border-y border-primary/20 bg-primary text-primary-foreground"
    >
      <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-center md:gap-14">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase opacity-80">
              <BookOpen size={15} aria-hidden="true" />
              Palavra de cada dia
            </p>
            <p className="mt-5 text-sm font-semibold tracking-wide uppercase opacity-75">
              {ehDeHoje ? "Leitura de hoje" : "Próxima leitura"}
              {semana ? ` · ${semana}` : ""}
            </p>
            <h2 className="mt-2 font-display text-4xl leading-[0.95] uppercase sm:text-5xl">
              {dia.titulo}
            </h2>
            <p className="mt-4 text-sm font-semibold tracking-wide uppercase opacity-75">
              {porExtenso}
            </p>
          </div>

          <div>
            <blockquote className="border-l-2 border-primary-foreground/30 pl-5">
              <p className="font-display text-lg leading-snug sm:text-xl">
                &ldquo;{dia.versiculo}&rdquo;
              </p>
              <footer className="mt-3 text-xs font-semibold tracking-[0.16em] uppercase opacity-75">
                {dia.referencia}
              </footer>
            </blockquote>

            {primeiro ? (
              <p className="mt-6 line-clamp-4 leading-relaxed opacity-90">
                {paragrafoEmTexto(primeiro)}
              </p>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                to="/palavra-de-cada-dia/$data"
                params={{ data: dia.data }}
                className="inline-flex items-center gap-2 rounded-full bg-primary-foreground px-7 py-3 text-sm font-semibold tracking-wide text-primary uppercase transition-opacity hover:opacity-90"
              >
                Ler a palavra {ehDeHoje ? "de hoje" : "do dia"} <ArrowRight size={16} />
              </Link>
              <Link
                to="/palavra-de-cada-dia"
                className="text-sm font-semibold tracking-[0.14em] uppercase opacity-80 transition-opacity hover:opacity-60"
              >
                Ver todas as leituras
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
