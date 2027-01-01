import { Fragment } from "react";

import type { Paragrafo } from "@/data/devocional";

/**
 * Renderiza os paragrafos de um dia do devocional. O texto vem em trechos
 * porque a fonte marca em italico o versiculo citado dentro do corpo.
 */
export function Paragrafos({
  paragrafos,
  className,
}: {
  paragrafos: Paragrafo[];
  className?: string;
}) {
  return (
    <>
      {paragrafos.map((paragrafo, i) => (
        <p key={i} className={className}>
          {paragrafo.map((trecho, j) =>
            trecho.enfase ? (
              <em key={j}>{trecho.texto}</em>
            ) : (
              <Fragment key={j}>{trecho.texto}</Fragment>
            ),
          )}
        </p>
      ))}
    </>
  );
}
