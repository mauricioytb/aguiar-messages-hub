import { Link } from "@tanstack/react-router";

import { dataPorExtenso, paragrafoEmTexto, type Dia } from "@/data/devocional";

/** Card do arquivo de leituras. */
export function DiaCard({ dia }: { dia: Dia }) {
  const primeiro = dia.corpo[0];

  return (
    <article className="group rounded-xl border border-border/60 bg-card p-5 shadow-[var(--shadow-soft)] transition-transform duration-300 hover:-translate-y-1">
      <Link to="/palavra-de-cada-dia/$data" params={{ data: dia.data }} className="block">
        <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
          {dataPorExtenso(dia.data)}
        </p>
        <h3 className="mt-3 font-display text-xl leading-tight tracking-wide text-foreground uppercase">
          {dia.titulo}
        </h3>
        <p className="mt-2 text-sm font-semibold text-muted-foreground">{dia.referencia}</p>
        {primeiro ? (
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {paragrafoEmTexto(primeiro)}
          </p>
        ) : null}
        <span className="mt-4 inline-block text-xs font-semibold tracking-[0.16em] text-accent uppercase transition-opacity group-hover:opacity-70">
          Ler &rarr;
        </span>
      </Link>
    </article>
  );
}
