export const site = {
  nome: "Maurício Aguiar",
  titulo: "Pb. Maurício Aguiar",
  tagline: "Um chamado. Uma mensagem. Uma missão.",
  whatsappNumero: "(81) 97505-3747",
  whatsappLink: "https://wa.me/5581975053747",
  youtube: "https://www.youtube.com/@MauricioAguiarcanal",
  instagram: "https://instagram.com/mauricioaguiaroficial",
  tiktok: "https://tiktok.com/@mauricioaguiarcanal",
  /** Formulário da campanha: ao responder, a pessoa recebe o link do grupo. */
  pesquisaLink: "https://mauricioaguiar.autoridade.digital/",
  /** Link de convite do grupo oficial no WhatsApp. */
  grupoWhatsappLink:
    "https://chat.whatsapp.com/K4IXwvTkjp18M7IREplkR4?s=cl&p=i&mlu=4&ilr=4&iam=2",
};

export const heroImage = "/mauricio-hero.jpg";

/**
 * Redes sociais oficiais.
 */
export const redes = [
  { id: "youtube", nome: "YouTube", handle: "@MauricioAguiarcanal", href: site.youtube },
  { id: "instagram", nome: "Instagram", handle: "@mauricioaguiaroficial", href: site.instagram },
  { id: "tiktok", nome: "TikTok", handle: "@mauricioaguiarcanal", href: site.tiktok },
] as const;

/** Monta o link de um vídeo do YouTube a partir do seu ID. */
export const youtubeUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/**
 * Mensagens em destaque — pregações e vídeos do canal.
 *
 * Esta lista serve de fallback quando a chave `YOUTUBE_API_KEY` ainda não foi
 * configurada. Com a chave ativa, `src/lib/youtube.functions.ts` substitui
 * estes dados pelos vídeos atuais do canal direto da YouTube Data API v3.
 *
 * As capas vêm da miniatura oficial do YouTube (ver MensagemCard), então
 * `capa` é opcional.
 */
export type Mensagem = {
  id: string;
  titulo: string;
  capa?: string;
  youtubeId?: string;
};

export const mensagens: Mensagem[] = [
  { id: "cansaco", titulo: "Cansaço", youtubeId: "lpRt2doGraA" },
  { id: "escolhas-improvaveis", titulo: "Escolhas improváveis", youtubeId: "joUJi0NFWXg" },
  { id: "tempo-de-restituicao", titulo: "Tempo de restituição", youtubeId: "FCMjatTh15o" },
  { id: "amigos-de-deus", titulo: "Amigos de Deus", youtubeId: "elIlgc_WGJk" },
  { id: "a-graca-que-te-mantem-de-pe", titulo: "A graça que te mantém de pé", youtubeId: "i28j2yu0vmc" },
  { id: "desprezados", titulo: "Desprezados", youtubeId: "d2RzUK9SC5s" },
  { id: "quando-deus-se-cala", titulo: "Quando Deus se cala", youtubeId: "5Px3AFxvHoA" },
  { id: "deus-nao-vai-desistir-de-ti", titulo: "Deus não vai desistir de ti", youtubeId: "qDGIytwyruU" },
  { id: "nao-bote-teu-coracao-nos-lugares-errados", titulo: "Não bote teu coração nos lugares errados", youtubeId: "i93Rjmql-64" },
  { id: "deus-precisa-te-pesar", titulo: "Deus precisa te pesar", youtubeId: "0456t7I-QxY" },
  { id: "ainda-nao-e-o-fim", titulo: "Ainda não é o fim", youtubeId: "hhstmPytvfo" },
  { id: "deus-conhece-tua-dor", titulo: "Deus conhece tua dor", youtubeId: "fz9c9lhlTIw" },
  { id: "testemunho", titulo: "Testemunho", youtubeId: "iPci5gv09Oc" },
  { id: "uma-fonte-na-solidao", titulo: "Uma fonte na solidão", youtubeId: "s57V86Q4l_4" },
  { id: "nao-fuja-de-deus", titulo: "Não fuja de Deus", youtubeId: "fHtMSZG_GUs" },
  { id: "tu-es-a-escolha-de-deus", titulo: "Tu és a escolha de Deus", youtubeId: "iKoBzZvV5o8" },
  { id: "deus-conhece-tua-estrutura", titulo: "Deus conhece tua estrutura", youtubeId: "TrzEigYAV_c" },
];

/**
 * Devocionais em vídeo no YouTube.
 *
 * Fallback estático da playlist "Devocionais | Pb. Mauricio aguiar". Com a
 * chave `YOUTUBE_API_KEY` ativa, `src/lib/youtube.functions.ts` retorna os
 * itens atuais da playlist.
 */
export type Devocional = {
  id: string;
  titulo: string;
  youtubeId?: string;
};

export const devocionais: Devocional[] = [
  {
    id: "deus-quer-te-perdoar",
    titulo: "Deus quer te perdoar — Salmos 23",
    youtubeId: "4aua3vlz1vI",
  },
  {
    id: "as-misericordias-de-deus",
    titulo: "As misericórdias de Deus",
    youtubeId: "WnUB5LCnBls",
  },
  {
    id: "paz-em-meio-ao-caos",
    titulo: "Paz em meio ao caos — Salmos 29",
    youtubeId: "jPBOYwlwnqQ",
  },
  {
    id: "a-bondade-de-deus",
    titulo: "A bondade de Deus",
    youtubeId: "SQnX_d7GIVc",
  },
  {
    id: "devocional-salmos-23",
    titulo: "Devocional — Salmos 23",
    youtubeId: "36XDU67UVnM",
  },
  {
    id: "devocional-isaias-5",
    titulo: "Devocional — Isaías 5",
    youtubeId: "2e7DeKgZNp4",
  },
  {
    id: "deus-esta-contigo",
    titulo: "Deus está contigo",
    youtubeId: "oF842ojn9oI",
  },
];

/**
 * Agenda de eventos do Pb. Maurício Aguiar.
 */
export type EventoAgenda = {
  id: string;
  data: string; // ISO yyyy-mm-dd
  dataFim?: string; // ISO yyyy-mm-dd, quando o evento dura mais de um dia
  titulo: string;
  local?: string;
  cidade: string;
  hora?: string;
  endereco?: string;
};

export const agenda: EventoAgenda[] = [
  {
    id: "evt-2027-01-07-sjp",
    data: "2027-01-07",
    titulo: "Janeiro Profético",
    local: "Afonso Pena",
    cidade: "São José dos Pinhais, PR",
  },
  {
    id: "evt-2027-01-09-joinville",
    data: "2027-01-09",
    titulo: "12 Dias de Clamor | Feat UMADJO",
    local: "Templo Sede da IEADJO",
    cidade: "Joinville, SC",
    hora: "19h",
    endereco: "Av. Getúlio Vargas, 463 — Bucarein",
  },
  {
    id: "evt-2027-01-11-araucaria",
    data: "2027-01-11",
    titulo: "Araucária",
    cidade: "Araucária, PR",
  },
  {
    id: "evt-2027-01-15-tamandare",
    data: "2027-01-15",
    titulo: "Sexta-feira Profética",
    cidade: "Almirante Tamandaré, PR",
  },
  {
    id: "evt-2027-01-18-sao-luis",
    data: "2027-01-18",
    dataFim: "2027-01-20",
    titulo: "São Luís",
    cidade: "São Luís, MA",
  },
  {
    id: "evt-2027-01-23-alagoas",
    data: "2027-01-23",
    dataFim: "2027-01-24",
    titulo: "Alagoas",
    cidade: "Alagoas",
  },
  {
    id: "evt-2027-01-27-curitiba",
    data: "2027-01-27",
    titulo: "Curitiba",
    local: "Tingui",
    cidade: "Curitiba, PR",
  },
  {
    id: "evt-2027-01-31-sc",
    data: "2027-01-31",
    titulo: "Santa Catarina",
    cidade: "Santa Catarina",
  },
  {
    id: "evt-2027-02-05-quixelo",
    data: "2027-02-05",
    dataFim: "2027-02-09",
    titulo: "VI Retiro Espiritual — O Chamado Ainda Arde",
    local: "Assembleia de Deus, Templo Central",
    cidade: "Quixelô, CE",
  },
];
