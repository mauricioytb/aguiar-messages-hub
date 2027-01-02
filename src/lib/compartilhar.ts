import { dataPorExtenso, type Dia } from "@/data/devocional";

/**
 * O que é preciso para alguém compartilhar a Palavra de Cada Dia: o endereço
 * do dia, as artes prontas e o texto que acompanha.
 *
 * As artes ficam em `public/palavra/` e são geradas pelo projeto
 * `mauricio-aguiar` (`scripts/palavra_cartao.py`), o mesmo gerador que produz
 * o que o Maurício posta no Instagram. Não são montadas no navegador de
 * propósito: o cartão que o visitante publica tem de ser igual ao do perfil
 * dele, nas fontes da casa, e a prévia de link precisa ser arquivo estático de
 * qualquer jeito.
 */

export const BASE_SITE = "https://mauricioaguiar.lovable.app";

export type FormatoArte = "story" | "feed" | "og";

/** Caminho da arte do dia. `data` é AAAA-MM-DD. */
export function arteDoDia(data: string, formato: FormatoArte): string {
  const extensao = formato === "og" ? "jpg" : "png";
  return `/palavra/${data}-${formato}.${extensao}`;
}

/** Endereço público da leitura do dia. */
export function urlDoDia(data: string): string {
  return `${BASE_SITE}/palavra-de-cada-dia/${data}`;
}

/**
 * Texto pronto para ir junto do link — em WhatsApp, Telegram ou legenda.
 *
 * Começa pelo versículo porque é o que faz alguém parar de rolar a tela; o
 * título e a data vêm depois, para situar, e o link fecha. Sem emoji: a
 * identidade do Maurício é tipográfica, e emoji em citação bíblica envelhece
 * a mensagem.
 */
export function textoCompartilhavel(dia: Dia): string {
  return [
    `“${dia.versiculo}”`,
    `— ${dia.referencia}`,
    "",
    `${dia.titulo} · Palavra de Cada Dia, ${dataPorExtenso(dia.data)}`,
    "Pb. Maurício Aguiar",
    "",
    urlDoDia(dia.data),
  ].join("\n");
}
