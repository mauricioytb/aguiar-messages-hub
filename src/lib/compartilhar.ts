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

export type TemaArte = "preto" | "azul" | "creme" | "noite";

/**
 * As cores em que cada dia é gerado. O preto é a identidade da casa e segue
 * sendo o padrão: é o que o Maurício posta e o que vai na prévia de link. Os
 * outros existem para quem compartilha escolher — tem gente que não quer um
 * quadro preto no meio dos stories, e arte que a pessoa não acha com a cara
 * dela não é postada.
 *
 * `amostra` é só a bolinha do seletor; as artes em si vêm prontas do gerador.
 */
export const TEMAS_ARTE: ReadonlyArray<{
  id: TemaArte;
  nome: string;
  amostra: string;
  contorno?: boolean;
}> = [
  { id: "preto", nome: "Preto", amostra: "#000000" },
  { id: "azul", nome: "Azul bebê", amostra: "#D6E7F5", contorno: true },
  { id: "creme", nome: "Creme", amostra: "#F2EADF", contorno: true },
  { id: "noite", nome: "Azul noite", amostra: "#0E1B2A" },
];

// `satisfies` em vez de anotar o tipo: preserva o literal "preto", sem o
// qual `Exclude<TemaArte, typeof TEMA_PADRAO>` colapsa para `never`.
export const TEMA_PADRAO = "preto" satisfies TemaArte;

/**
 * Caminho da arte do dia, sempre no preto da casa. `data` é AAAA-MM-DD.
 *
 * Existe UM arquivo por formato, e não um por cor: as outras cores saem dele
 * no navegador, em `lib/recolorir.ts`. Guardar uma família de arquivos por
 * tema custaria perto de 110 MB de repositório por ano de devocional, e
 * obrigaria a regerar tudo a cada ajuste de texto.
 */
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
