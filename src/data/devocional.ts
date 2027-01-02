// GERADO AUTOMATICAMENTE — nao edite a mao.
// Fonte: projeto mauricio-aguiar, scripts/gerar_devocional_ts.py
// Os textos vem dos dias escritos em devocional/dias/*.md. Para mudar um texto,
// mude o .md e rode o script de novo.

/** Pedaco de paragrafo. enfase = estava em *italico* na fonte. */
export interface Trecho {
  texto: string;
  enfase?: boolean;
}

export type Paragrafo = Trecho[];

export interface Dia {
  /** AAAA-MM-DD. E a chave do dia e o parametro da rota. */
  data: string;
  titulo: string;
  /** Texto do versiculo em destaque, sem aspas. */
  versiculo: string;
  /** "Neemias 2:4" */
  referencia: string;
  /** Passagem do dia: "Neemias 1:1-11; 2:1-8". Vazio = nao renderizar. */
  leitura: string;
  tema: string[];
  /** Bloco tematico da semana. Vazio = nao renderizar. */
  bloco: string;
  corpo: Paragrafo[];
  /** Vazio = nao renderizar a secao. */
  conselho: Paragrafo[];
  acao: Paragrafo[];
  oracao: Paragrafo[];
}

const MESES = [
  "janeiro", "fevereiro", "marco", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
] as const;

const MESES_ACENTUADOS: Record<string, string> = { marco: "março" };

/** "2027-01-01" -> "1 de janeiro de 2027". Vazio quando a data nao presta. */
export function dataPorExtenso(iso: string): string {
  const [ano, mes, dia] = iso.split("-").map(Number);
  if (!ano || !mes || !dia || mes < 1 || mes > 12) return "";
  const nome = MESES[mes - 1];
  if (!nome) return "";
  return `${dia} de ${MESES_ACENTUADOS[nome] ?? nome} de ${ano}`;
}

const SEMANA = [
  "domingo", "segunda-feira", "terca-feira", "quarta-feira",
  "quinta-feira", "sexta-feira", "sabado",
] as const;

const SEMANA_ACENTUADA: Record<string, string> = {
  "terca-feira": "terça-feira",
  sabado: "sábado",
};

/** "2027-01-01" -> "sexta-feira". Vazio quando a data nao presta. */
export function diaDaSemana(iso: string): string {
  const [ano, mes, dia] = iso.split("-").map(Number);
  if (!ano || !mes || !dia) return "";
  // UTC de proposito: com horario local a data vira o dia anterior a oeste de Greenwich.
  const indice = new Date(Date.UTC(ano, mes - 1, dia)).getUTCDay();
  const nome = SEMANA[indice];
  if (!nome) return "";
  return SEMANA_ACENTUADA[nome] ?? nome;
}

/** Junta os trechos num texto corrido, para meta description e JSON-LD. */
export function paragrafoEmTexto(p: Paragrafo): string {
  return p.map((t) => t.texto).join("");
}

/** Data de hoje no fuso de Brasilia, como AAAA-MM-DD. */
export function hojeNoBrasil(agora: Date = new Date()): string {
  // sv-SE ja formata em AAAA-MM-DD. O fuso e fixo de proposito: o devocional vira
  // a meia-noite de Brasilia, nao a do servidor (UTC) nem a do visitante.
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Sao_Paulo" }).format(agora);
}

/** O dia publicado mais recente ate `hoje` (AAAA-MM-DD). */
export function diaDeHoje(hoje: string): Dia | undefined {
  return dias.find((d) => d.data <= hoje) ?? dias[dias.length - 1];
}

export function diaPorData(data: string): Dia | undefined {
  return dias.find((d) => d.data === data);
}

/** Mais novo primeiro. */
export const dias: Dia[] = [
  {
    data: "2027-01-02",
    titulo: "O milagre da renovação",
    versiculo: "As misericórdias do Senhor são a causa de não sermos consumidos, porque as suas misericórdias não têm fim; novas são cada manhã; grande é a tua fidelidade.",
    referencia: "Lamentações 3:22-23",
    leitura: "Lamentações 3:19-26; 2 Coríntios 4:16-18",
    tema: ["renovação", "misericórdia", "força"],
    bloco: "",
    corpo: [
      [{ texto: "Há algo interessante nos primeiros dias de um novo ano. As pessoas estão mais motivadas e até aquilo que parecia difícil de realizar no ano anterior passa a ser visto com outros olhos. É como se a vida tivesse recomeçado. Gosto de chamar essa experiência de milagre da renovação." }],
      [{ texto: "O curioso é que, de um dia para o outro, poucas coisas realmente mudaram. As responsabilidades continuam praticamente as mesmas e os desafios do ano passado nos acompanharam até aqui. No entanto, existe em nós uma disposição renovada para enfrentá-los." }],
      [{ texto: "Isso me faz pensar em uma verdade que, por vezes, deixamos passar despercebida na leitura das Escrituras." }],
      [{ texto: "Em meio à destruição de Jerusalém, o escritor de Lamentações reconheceu que as misericórdias do Senhor são novas a cada manhã. Observe que o texto não diz a cada ano. Diz a cada manhã." }],
      [{ texto: "Talvez um dos nossos erros seja tentar enfrentar os desafios de hoje com as forças que nos restaram de ontem. Carregamos o cansaço de dias anteriores, acumulamos preocupações e esquecemo-nos de recorrer àquele que pode nos renovar diariamente." }],
      [{ texto: "Fico pensando em como seriam os nossos dias se, ao despertar, tivéssemos a mesma expectativa que temos ao começar um novo ano, mas com a consciência de que a nossa renovação não depende do calendário, e sim da fidelidade de Deus." }],
      [{ texto: "Quantas manhãs começamos sem perceber que a misericórdia daquele dia já estava ali, pronta para nos sustentar?" }],
    ],
    conselho: [
      [{ texto: "Antes de se ocupar com as responsabilidades de hoje, reserve um momento para pedir a Deus que renove as suas forças. Lembre-se: você não precisa enfrentar os desafios deste dia apenas com as forças que lhe restaram de ontem." }],
    ],
    acao: [],
    oracao: [],
  },
  {
    data: "2027-01-01",
    titulo: "Planos",
    versiculo: "E o rei me disse: Que me pedes agora? Então orei ao Deus dos céus.",
    referencia: "Neemias 2:4",
    leitura: "Neemias 1:1-11; 2:1-8",
    tema: ["oração", "recomeço", "planos"],
    bloco: "",
    corpo: [
      [{ texto: "Trabalho numa empresa e, algumas vezes por ano, participo de entrevistas com candidatos a uma vaga. Avaliamos a formação, a experiência e as aptidões de cada um, procurando identificar quem melhor atende às necessidades da empresa." }],
      [{ texto: "É interessante observar como os candidatos, em sua maioria, chegam preparados. Alguns já têm na ponta da língua a resposta para aquela velha pergunta sobre o seu maior defeito. E, convenhamos, se soubéssemos de antemão que seríamos entrevistados pelo presidente da empresa, provavelmente nos prepararíamos ainda mais." }],
      [{ texto: "Neemias teve a oportunidade de fazer um pedido ao homem mais poderoso do seu tempo. Havia cerca de quatro meses que recebera notícias da triste situação em que se encontrava Jerusalém. Desde então, vinha chorando, jejuando e orando a Deus." }],
      [{ texto: "Certo dia, enquanto Neemias servia vinho ao rei, o monarca percebeu a tristeza dele e, depois de ouvir o motivo, perguntou-lhe o que desejava." }],
      [{ texto: "Gosto de um pequeno detalhe que Neemias fez questão de registrar antes de contar o que respondeu ao rei. " }, { texto: "\"Então orei ao Deus dos céus\"", enfase: true }, { texto: " (NEEMIAS 2:4)." }],
      [{ texto: "Pelo que lemos a seguir, Neemias já sabia muito bem o que pedir. Tinha em mente por quanto tempo ficaria ausente, de quais cartas precisaria para a viagem e até de onde viria a madeira para a reconstrução. Ainda assim, depois de meses de oração e com tantos detalhes já planejados, sentiu a necessidade de orar mais uma vez." }],
      [{ texto: "Ao começar um novo ano, também tenho os meus planos. Há coisas que desejo realizar, outras que preciso mudar e algumas que ficaram pendentes do ano passado. Confesso que, por vezes, quando me lembro de orar a respeito delas, já decidi tudo. Resta-me apenas pedir a Deus que abençoe o que resolvi fazer." }],
      [{ texto: "Fico pensando em quantas vezes, ao longo do ano que passou, pedi a Deus que me ajudasse a realizar alguma coisa sem antes lhe perguntar se era aquilo mesmo que eu deveria fazer." }],
      [{ texto: "Se Deus pudesse acrescentar algo à minha lista de planos para este ano, o que acrescentaria? E o que riscaria?" }],
    ],
    conselho: [
      [{ texto: "Ao longo do dia, sempre que se lembrar de algo que deseja realizar neste novo ano, aproveite a ocasião para conversar com Deus a respeito disso. Foi o que Neemias fez, mesmo tendo apenas alguns segundos diante do rei." }],
    ],
    acao: [],
    oracao: [],
  },
];
