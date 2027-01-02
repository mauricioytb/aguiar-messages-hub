import { useEffect } from "react";
import { useRouter } from "@tanstack/react-router";

import { hojeNoBrasil } from "@/data/devocional";

/**
 * Recarrega os dados da rota quando a data de Brasilia muda com a aba aberta.
 *
 * A data de hoje sai do loader, no servidor, e fica guardada junto com o estado
 * da pagina. Sem este hook, quem deixa o site aberto durante a virada da
 * meia-noite continua vendo a leitura do dia anterior, porque o router nao
 * reexecuta o loader sozinho.
 *
 * @param hoje A data (AAAA-MM-DD) com que a pagina foi renderizada.
 */
export function useViradaDoDia(hoje: string): void {
  const router = useRouter();

  useEffect(() => {
    const conferir = () => {
      if (document.visibilityState !== "visible") return;
      if (hojeNoBrasil() === hoje) return;
      void router.invalidate();
    };

    // A aba pode ter ficado horas em segundo plano antes de voltar ao foco.
    conferir();

    document.addEventListener("visibilitychange", conferir);
    window.addEventListener("focus", conferir);
    // Cobre a aba que esta aberta e visivel na hora em que o dia vira.
    const timer = window.setInterval(conferir, 60_000);

    return () => {
      document.removeEventListener("visibilitychange", conferir);
      window.removeEventListener("focus", conferir);
      window.clearInterval(timer);
    };
  }, [hoje, router]);
}
