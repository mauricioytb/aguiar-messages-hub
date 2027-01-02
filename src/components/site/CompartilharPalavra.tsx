import { useEffect, useState } from "react";
import { Check, Copy, Download, MessageCircle, Share2 } from "lucide-react";

import type { Dia } from "@/data/devocional";
import { arteDoDia, textoCompartilhavel, urlDoDia } from "@/lib/compartilhar";

/**
 * Bloco de compartilhamento da leitura do dia.
 *
 * O problema que ele resolve: quem gosta do texto não tem o que postar. Link
 * cru no story não rende, e ninguém vai montar uma arte. Então o site entrega
 * a arte pronta — a MESMA que vai no perfil do Maurício — e o texto pronto.
 *
 * Três caminhos, em ordem de quem usa mais:
 *
 *   1. Compartilhar  só aparece no celular, onde existe a folha do sistema.
 *      Vai com o ARQUIVO junto, então o Instagram aparece na lista e a pessoa
 *      posta o story sem passar pela galeria.
 *   2. WhatsApp      é por onde esse público repassa as coisas. Link com
 *      prévia, que agora existe porque cada dia tem og:image.
 *   3. Baixar        o caminho que funciona em tudo, inclusive no desktop e
 *      quando a folha do sistema não aceita arquivo (Chrome no Windows).
 *
 * Por que não um botão "postar no Instagram": não existe. O Instagram não
 * abre composição de story a partir da web; o que existe é a folha do sistema
 * com o arquivo, que é exatamente o caminho 1.
 */
export function CompartilharPalavra({ dia }: { dia: Dia }) {
  const [podeFolha, setPodeFolha] = useState(false);
  const [podeArquivo, setPodeArquivo] = useState(false);
  const [copiado, setCopiado] = useState(false);

  const texto = textoCompartilhavel(dia);
  const url = urlDoDia(dia.data);

  // A detecção fica em efeito, e não no corpo, para o HTML do servidor e o da
  // primeira pintura serem iguais: sem isso o React acusa divergência de
  // hidratação, porque no servidor não há `navigator`.
  useEffect(() => {
    if (typeof navigator === "undefined" || !navigator.share) return;
    setPodeFolha(true);
    try {
      const teste = new File([new Blob([""], { type: "image/png" })], "t.png", {
        type: "image/png",
      });
      setPodeArquivo(Boolean(navigator.canShare?.({ files: [teste] })));
    } catch {
      setPodeArquivo(false);
    }
  }, []);

  async function compartilhar() {
    try {
      if (podeArquivo) {
        const resposta = await fetch(arteDoDia(dia.data, "story"));
        if (resposta.ok) {
          const blob = await resposta.blob();
          const arquivo = new File([blob], `palavra-${dia.data}.png`, {
            type: blob.type || "image/png",
          });
          if (navigator.canShare?.({ files: [arquivo] })) {
            await navigator.share({ files: [arquivo], text: texto });
            return;
          }
        }
      }
      await navigator.share({ title: dia.titulo, text: texto, url });
    } catch (erro) {
      // Cancelar a folha do sistema dispara AbortError: não é falha.
      if ((erro as Error)?.name !== "AbortError") await copiar();
    }
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      // Safari antigo e páginas sem permissão de área de transferência.
      const campo = document.createElement("textarea");
      campo.value = texto;
      campo.setAttribute("readonly", "");
      campo.style.position = "fixed";
      campo.style.opacity = "0";
      document.body.appendChild(campo);
      campo.select();
      document.execCommand("copy");
      document.body.removeChild(campo);
    }
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  }

  const botao =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90";

  return (
    <section
      aria-labelledby="compartilhar-palavra"
      className="mt-14 rounded-2xl border border-border/60 bg-secondary/50 p-6 sm:p-8"
    >
      <div className="grid gap-8 sm:grid-cols-[152px_minmax(0,1fr)] sm:items-start">
        <img
          src={arteDoDia(dia.data, "story")}
          alt={`Arte da Palavra de Cada Dia: ${dia.titulo}`}
          width={1080}
          height={1920}
          loading="lazy"
          className="mx-auto w-32 rounded-lg border border-border/60 shadow-[var(--shadow-soft)] sm:mx-0 sm:w-full"
        />

        <div>
          <p className="text-xs font-semibold tracking-[0.28em] text-accent uppercase">
            Compartilhe
          </p>
          <h2
            id="compartilhar-palavra"
            className="mt-3 font-display text-2xl leading-tight text-foreground uppercase sm:text-3xl"
          >
            Leve esta palavra para as suas redes
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            A arte do dia já está pronta, com o versículo e a referência. Poste no seu story, mande
            no grupo da sua igreja ou envie para alguém que precisa ler isto hoje.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {podeFolha ? (
              <button
                type="button"
                onClick={compartilhar}
                className={`${botao} bg-primary text-primary-foreground`}
              >
                <Share2 size={16} aria-hidden="true" /> Compartilhar
              </button>
            ) : null}

            <a
              href={`https://wa.me/?text=${encodeURIComponent(texto)}`}
              target="_blank"
              rel="noreferrer"
              className={`${botao} ${
                podeFolha
                  ? "border border-border bg-card text-foreground"
                  : "bg-primary text-primary-foreground"
              }`}
            >
              <MessageCircle size={16} aria-hidden="true" /> WhatsApp
            </a>

            <button
              type="button"
              onClick={copiar}
              className={`${botao} border border-border bg-card text-foreground`}
            >
              {copiado ? (
                <>
                  <Check size={16} aria-hidden="true" /> Copiado
                </>
              ) : (
                <>
                  <Copy size={16} aria-hidden="true" /> Copiar texto e link
                </>
              )}
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              Baixar a arte
            </p>
            <a
              href={arteDoDia(dia.data, "story")}
              download={`palavra-${dia.data}-story.png`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-opacity hover:opacity-70"
            >
              <Download size={15} aria-hidden="true" /> Story (9:16)
            </a>
            <a
              href={arteDoDia(dia.data, "feed")}
              download={`palavra-${dia.data}-feed.png`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-opacity hover:opacity-70"
            >
              <Download size={15} aria-hidden="true" /> Post (4:5)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
