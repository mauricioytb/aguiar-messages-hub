// GERADO AUTOMATICAMENTE — nao edite a mao.
// Fonte: projeto mauricio-aguiar, scripts/gerar_pregacoes_ts.py
// Os textos vem dos capitulos e descricoes reais das pregacoes; nada aqui e
// gerado por IA a partir do nada. Para mudar um texto, mude a fonte e rode o
// script de novo.

export interface Capitulo {
  /** "07:35" ou "1:01:05" */
  tempo: string;
  titulo: string;
}

export interface Pregacao {
  slug: string;
  videoId: string;
  titulo: string;
  /** Cidade. Vazio quando a fonte nao diz. */
  local: string;
  /** Congresso, simposio, encontro. Vazio quando a fonte nao diz. */
  evento: string;
  tema: string;
  textoBase: string;
  /** AAAA-MM-DD */
  data: string;
  duracaoMin: number;
  views: number;
  /** Paragrafos de abertura. Vazio = nao renderizar a secao. */
  introducao: string[];
  topicos: string[];
  capitulos: Capitulo[];
  textosCitados: string[];
}

/** Converte "07:35" ou "1:01:05" em segundos, para o link ?t= do YouTube. */
export function tempoParaSegundos(tempo: string): number {
  const partes = tempo.split(":").map(Number);
  if (partes.some((n) => !Number.isFinite(n))) return 0;
  return partes.reduce((total, n) => total * 60 + n, 0);
}

/** Link do YouTube no minuto do capitulo. */
export function linkDoCapitulo(videoId: string, tempo: string): string {
  return `https://www.youtube.com/watch?v=${videoId}&t=${tempoParaSegundos(tempo)}s`;
}

/** "2026-03-20" -> "20 de março de 2026". */
export function dataPorExtenso(iso: string): string {
  const meses = [
    "janeiro", "fevereiro", "março", "abril", "maio", "junho",
    "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
  ];
  const [ano, mes, dia] = iso.split("-").map(Number);
  if (!ano || !mes || !dia) return "";
  return `${dia} de ${meses[mes - 1]} de ${ano}`;
}

/** Duracao em ISO 8601, para o JSON-LD do VideoObject. */
export function duracaoISO(minutos: number): string {
  return `PT${minutos}M`;
}

export function pregacaoPorSlug(slug: string): Pregacao | undefined {
  return pregacoes.find((p) => p.slug === slug);
}

/** Ordenadas da mais vista para a menos vista. */
export const pregacoes: Pregacao[] = [
  {
    "slug": "a-caverna-nao-e-o-fim",
    "videoId": "jRz22Z6Y0T0",
    "titulo": "A caverna não é o fim",
    "local": "Caruaru",
    "evento": "Simpósio de Doutrina",
    "tema": "",
    "textoBase": "",
    "data": "2026-03-20",
    "duracaoMin": 52,
    "views": 62984,
    "introducao": [
      "Mensagem ministrada pelo Pb. Maurício Aguiar no Simpósio de Doutrina, em Caruaru, sobre 1 Reis 19.",
      "Elias tinha acabado de ver fogo descer do céu no Carmelo. Um dia depois estava debaixo de um pé de zimbro, no deserto, pedindo para morrer. Entre uma coisa e outra houve apenas um recado: o juramento de Jezabel. Esta mensagem acompanha o profeta nesse trajeto — do monte onde todos olhavam para ele até a caverna de Horebe, onde não havia ninguém olhando.",
      "É na caverna que o profeta tira a capa. Fora dali ele era o homem do fogo; dentro dela era um homem cansado, e foi assim que Deus o encontrou — não com repreensão, mas com comida, com sono e com uma frase: longa é a tua jornada. A saída da caverna também não veio como alívio, e sim como ordem de serviço: Hazael, Jeú e Eliseu.",
      "\"E depois do fogo uma voz mansa e delicada.\" — 1 Reis 19.12",
      "Esta mensagem é sobre o que Deus faz com quem chega ao fim das próprias forças logo depois de uma vitória, e sobre por que a excelência nunca esteve no vaso."
    ],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Louvor e leitura — 1 Reis 19.12-13"
      },
      {
        "tempo": "02:58",
        "titulo": "Elias, o profeta do fogo"
      },
      {
        "tempo": "06:33",
        "titulo": "A excelência não está no vaso"
      },
      {
        "tempo": "08:51",
        "titulo": "O leão e o urso: o preparo no oculto"
      },
      {
        "tempo": "13:53",
        "titulo": "O juramento de Jezabel"
      },
      {
        "tempo": "16:10",
        "titulo": "\"Deus não nos deu espírito de covardia\""
      },
      {
        "tempo": "17:59",
        "titulo": "Os holofotes não iludem os olhos de Deus"
      },
      {
        "tempo": "25:20",
        "titulo": "Um dia de deserto e o pé de zimbro"
      },
      {
        "tempo": "28:23",
        "titulo": "\"Levanta, Elias: longa é a tua jornada\""
      },
      {
        "tempo": "32:16",
        "titulo": "Horebe, o monte da aliança"
      },
      {
        "tempo": "36:36",
        "titulo": "É na caverna que o profeta tira a capa"
      },
      {
        "tempo": "39:41",
        "titulo": "Ministração"
      },
      {
        "tempo": "47:43",
        "titulo": "Jeú, Hazael e Eliseu: a saída da caverna"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "barros-de-valor",
    "videoId": "MCRFhPJ8FcA",
    "titulo": "Barros de valor",
    "local": "Santa Cruz do Capibaribe",
    "evento": "Simpósio de Doutrina",
    "tema": "",
    "textoBase": "",
    "data": "2026-02-18",
    "duracaoMin": 51,
    "views": 59919,
    "introducao": [
      "Mensagem ministrada pelo Pb. Maurício Aguiar no Simpósio de Doutrina, em Santa Cruz do Capibaribe, sobre 2 Coríntios 4.7.",
      "Paulo evitava falar de si mesmo, mas em Corinto foi obrigado: havia gente medindo ministério por aparência e cobrando dele uma estatura que ele não tinha. A resposta dele não foi exibir força. Foi assumir que o tesouro vinha dentro de um vaso de barro — e que era exatamente esse o ponto.",
      "Barro não tem valor em si. O valor está nas mãos de quem o modela. O percurso da mensagem passa pelo aviso aos que se gloriam em campo alheio, pela igreja que se dizia rica sem saber que era miserável, e pela rua chamada Direita, onde Ananias foi buscar um homem que a igreja ainda tinha medo de receber. E chega ao incômodo que a simplicidade de Paulo causava em quem esperava outra coisa.",
      "\"Temos, porém, este tesouro em vasos de barro, para que a excelência do poder seja de Deus, e não de nós.\" — 2 Coríntios 4.7",
      "Esta mensagem é sobre por que o vaso foi feito para ser quebrado, e sobre o preço que se paga para o perfume sair."
    ],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Abertura e leitura — 2 Coríntios 4.7"
      },
      {
        "tempo": "04:52",
        "titulo": "Por que Paulo decidiu falar de si mesmo"
      },
      {
        "tempo": "06:49",
        "titulo": "\"Não em campo de outro\": o aviso aos falsos mestres"
      },
      {
        "tempo": "09:51",
        "titulo": "\"Rico sou, e não sabes que és miserável\""
      },
      {
        "tempo": "11:07",
        "titulo": "Ocultaste aos sábios, revelaste aos pequeninos"
      },
      {
        "tempo": "13:23",
        "titulo": "O recipiente: vasos de barro"
      },
      {
        "tempo": "14:55",
        "titulo": "O valor está nas mãos do oleiro"
      },
      {
        "tempo": "17:39",
        "titulo": "\"Em fraqueza, em temor e em grande tremor\""
      },
      {
        "tempo": "20:56",
        "titulo": "O que os olhos de Deus viram em nós"
      },
      {
        "tempo": "23:43",
        "titulo": "A simplicidade de Paulo incomodava a igreja"
      },
      {
        "tempo": "37:03",
        "titulo": "Ananias e a rua chamada Direita"
      },
      {
        "tempo": "38:20",
        "titulo": "O preço para o perfume sair"
      },
      {
        "tempo": "40:41",
        "titulo": "O vaso foi feito para ser quebrado"
      },
      {
        "tempo": "45:38",
        "titulo": "Ministração"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "quando-deus-se-cala",
    "videoId": "shPg4uGjFIE",
    "titulo": "Quando Deus se cala",
    "local": "Garanhuns",
    "evento": "",
    "tema": "",
    "textoBase": "",
    "data": "2026-06-19",
    "duracaoMin": 64,
    "views": 46879,
    "introducao": [
      "Mensagem ministrada pelo Pb. Maurício Aguiar em Garanhuns, sobre 1 Samuel 3.",
      "A Bíblia registra o silêncio de Deus como notícia: não havia visão manifesta naqueles dias. E explica a causa no capítulo anterior, no pecado dos filhos de Eli. Esta mensagem parte daí — da diferença entre um Deus calado e um Deus desinteressado.",
      "O caminho passa pelos artifícios que Deus já usou para falar com quem não queria ouvir: sonhos com Nabucodonosor e com Faraó, escrita na parede, e o caminho inverso de Enoque e de Moisés, com quem Ele avançou até onde um homem permitiu. O argumento é que o pecado calou o ouvido do homem, não a boca de Deus — e que Ele chega a quebrar o protocolo, passando por cima do sacerdote para chamar um menino deitado, quando procura um coração atento.",
      "\"Fala, Senhor, porque o teu servo ouve.\" — 1 Samuel 3.9",
      "Esta mensagem é sobre o que fazer quando parece não haver nem visão nem revelação, e sobre quem Deus procura quando quer alguém disposto a escutar."
    ],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Leitura — 1 Samuel 3.1"
      },
      {
        "tempo": "01:21",
        "titulo": "Jovens e adolescentes atentos à voz de Deus"
      },
      {
        "tempo": "06:14",
        "titulo": "Deus revela o profundo e o escondido — Daniel 2.22"
      },
      {
        "tempo": "11:30",
        "titulo": "O pecado calou o ouvido do homem, não a boca de Deus"
      },
      {
        "tempo": "12:18",
        "titulo": "Os artifícios: Deus fala por sonhos"
      },
      {
        "tempo": "18:58",
        "titulo": "Nabucodonosor, Faraó e a escrita na parede"
      },
      {
        "tempo": "24:00",
        "titulo": "Enoque e Moisés: até onde Deus avança com um homem"
      },
      {
        "tempo": "29:42",
        "titulo": "O pecado dos filhos de Eli"
      },
      {
        "tempo": "30:35",
        "titulo": "O silêncio sepulcral: nem visão, nem revelação"
      },
      {
        "tempo": "35:29",
        "titulo": "Deus quebra o protocolo para achar um coração atento"
      },
      {
        "tempo": "41:14",
        "titulo": "\"Fala, Senhor, que o teu servo ouve\""
      },
      {
        "tempo": "53:28",
        "titulo": "Ministração e apelo"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "voce-e-escolhido-por-deus",
    "videoId": "yVwd5A_j8qs",
    "titulo": "Você é Escolhido por Deus",
    "local": "Toritama",
    "evento": "",
    "tema": "",
    "textoBase": "",
    "data": "2025-05-31",
    "duracaoMin": 59,
    "views": 36953,
    "introducao": [
      "Nesta poderosa mensagem ministrada por Pb. Maurício Aguiar na Toritama, somos levados a refletir sobre o que realmente significa ser escolhido por Deus.",
      "A pregação começa com a queda de Saul, um rei que perdeu a unção por desobedecer, e segue com a emocionante história da escolha de Davi, o jovem esquecido que Deus enxergou no campo."
    ],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Leitura — 1 Samuel 16.1"
      },
      {
        "tempo": "05:33",
        "titulo": "Quando Deus escolhe, não manda emissário"
      },
      {
        "tempo": "07:03",
        "titulo": "\"Não atentes para a sua aparência\" — 1 Samuel 16.7"
      },
      {
        "tempo": "12:30",
        "titulo": "O Deus transcendente que também é pessoal"
      },
      {
        "tempo": "17:42",
        "titulo": "Saul: o coração transformado para o propósito"
      },
      {
        "tempo": "23:07",
        "titulo": "A presunção de Saul e a rejeição"
      },
      {
        "tempo": "24:42",
        "titulo": "Coração carregado de ódio não passa na escolha de Deus"
      },
      {
        "tempo": "29:07",
        "titulo": "Deus procura um coração preservado"
      },
      {
        "tempo": "29:37",
        "titulo": "A geração da imagem e da aparência"
      },
      {
        "tempo": "36:32",
        "titulo": "O leão e o urso: fidelidade sem testemunha"
      },
      {
        "tempo": "42:53",
        "titulo": "\"Senhor, tu me sondaste\" — Salmo 139"
      },
      {
        "tempo": "47:28",
        "titulo": "Provado e aprovado: a espada que não recua"
      },
      {
        "tempo": "53:33",
        "titulo": "A escolha veio antes do azeite"
      },
      {
        "tempo": "54:49",
        "titulo": "Apelo e batismo com o Espírito Santo"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "deus-nao-desiste-de-ti",
    "videoId": "isD0SFOlzgg",
    "titulo": "Deus não desiste de ti",
    "local": "Gameleira",
    "evento": "Congresso de adolescentes",
    "tema": "",
    "textoBase": "",
    "data": "2026-04-15",
    "duracaoMin": 50,
    "views": 24248,
    "introducao": [],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Leitura — Daniel 1.8"
      },
      {
        "tempo": "05:19",
        "titulo": "Nabucodonosor: o império que ninguém continha"
      },
      {
        "tempo": "06:40",
        "titulo": "Decisão firme desperta a fidelidade de Deus"
      },
      {
        "tempo": "11:40",
        "titulo": "Deus é um Deus de pactos — Jeremias 32.40"
      },
      {
        "tempo": "12:36",
        "titulo": "Os sessenta mancebos e os critérios do palácio"
      },
      {
        "tempo": "17:07",
        "titulo": "O que te faz grande é o pacto, não a perfeição"
      },
      {
        "tempo": "24:02",
        "titulo": "\"Vocês serão reino de sacerdotes\""
      },
      {
        "tempo": "25:03",
        "titulo": "A aliança com Abraão, Isaque e Jacó"
      },
      {
        "tempo": "29:09",
        "titulo": "\"Pela minha santidade eu jurei a Davi\""
      },
      {
        "tempo": "30:01",
        "titulo": "Deus espalhou a notícia da tua aliança"
      },
      {
        "tempo": "35:19",
        "titulo": "Daniel tomou posse da aliança dos pais"
      },
      {
        "tempo": "36:57",
        "titulo": "\"Deu Deus a Daniel graça e misericórdia\""
      },
      {
        "tempo": "41:26",
        "titulo": "A cova dos leões e o selo do rei"
      },
      {
        "tempo": "47:04",
        "titulo": "Deus ainda fecha a boca do leão"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "beba-da-fonte-que-e-deus",
    "videoId": "ZKZDnofpnsM",
    "titulo": "Beba da fonte que é Deus",
    "local": "Sirinhaém",
    "evento": "",
    "tema": "",
    "textoBase": "",
    "data": "2025-09-29",
    "duracaoMin": 68,
    "views": 21760,
    "introducao": [],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Leitura — 1 Samuel 25.2-3"
      },
      {
        "tempo": "05:47",
        "titulo": "O caráter de Abigail vinha na frente da beleza"
      },
      {
        "tempo": "06:36",
        "titulo": "\"Nem tudo que brilha é ouro\""
      },
      {
        "tempo": "12:10",
        "titulo": "Debaixo do jugo de Nabal, sem perder a essência"
      },
      {
        "tempo": "17:30",
        "titulo": "Interceder quando o céu já decretou sentença"
      },
      {
        "tempo": "23:24",
        "titulo": "Mergulhada nos segredos ocultos de Deus"
      },
      {
        "tempo": "24:17",
        "titulo": "A primeira arma de Abigail: a humilhação"
      },
      {
        "tempo": "30:31",
        "titulo": "A mulher que quebrou o vaso — João 12"
      },
      {
        "tempo": "35:34",
        "titulo": "Abigail profetiza e segura a mão de Davi"
      },
      {
        "tempo": "44:19",
        "titulo": "Por que a tua essência não muda: a fonte"
      },
      {
        "tempo": "47:05",
        "titulo": "As fontes de águas de Jerusalém"
      },
      {
        "tempo": "48:00",
        "titulo": "\"Quem tem sede, venha a mim e beba\""
      },
      {
        "tempo": "54:11",
        "titulo": "A mãe que pôs os filhos de joelhos"
      },
      {
        "tempo": "1:01:05",
        "titulo": "Oração pelas famílias"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "escolhidos-pequenos-grandes-propositos",
    "videoId": "DGeMUfWx7cU",
    "titulo": "Escolhidos pequenos grandes propósitos",
    "local": "",
    "evento": "",
    "tema": "",
    "textoBase": "",
    "data": "2026-12-05",
    "duracaoMin": 45,
    "views": 21495,
    "introducao": [
      "O PEQUENO PARA FAZER GRANDES COISAS | Pb. Maurício Aguiar",
      "Nesta pregação, compartilho uma mensagem sobre a soberania de Deus e a maneira extraordinária como Ele escolhe pessoas para cumprir os Seus propósitos.",
      "Em tempos de crise e de grandes desafios, Deus continua levantando pessoas para realizar aquilo que está no Seu coração. Suas escolhas não dependem de currículos, capacidades humanas ou condições sociais, mas da Sua vontade soberana.",
      "A história do rei Josias nos ensina muito sobre isso. Mesmo vindo de uma linhagem marcada pela idolatria e pelo pecado, ele foi escolhido para realizar uma grande transformação em Israel.",
      "Isso nos mostra que a nossa origem não limita aquilo que Deus pode fazer através de nós.",
      "Deus conhece o futuro, enxerga além das circunstâncias e sabe exatamente quem escolher para cumprir Seus propósitos. Por isso, precisamos aprender a depender inteiramente dEle, reconhecendo que o Senhor é o nosso maior mestre e direcionador."
    ],
    "topicos": [
      "A soberania e a onisciência de Deus",
      "Como Deus escolhe pessoas para grandes propósitos",
      "Por que Deus escolhe o pequeno para realizar grandes coisas",
      "A história do rei Josias e sua transformação em Israel",
      "Como superar as marcas de uma história familiar difícil",
      "A importância de depender inteiramente de Deus",
      "Como viver segundo os propósitos do Senhor",
      "A necessidade de buscar renovação espiritual na presença de Deus"
    ],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Leitura — Jeremias 1.5"
      },
      {
        "tempo": "05:10",
        "titulo": "Salmo 139: Deus viu o que ninguém viu"
      },
      {
        "tempo": "06:29",
        "titulo": "A escolha de Deus é soberana"
      },
      {
        "tempo": "11:49",
        "titulo": "O ministério não se aprende na letra"
      },
      {
        "tempo": "12:32",
        "titulo": "\"A capa é para o matuto\""
      },
      {
        "tempo": "18:08",
        "titulo": "Josias, o maior rei da história de Israel"
      },
      {
        "tempo": "22:51",
        "titulo": "Manassés, o avô matador de profetas"
      },
      {
        "tempo": "24:25",
        "titulo": "Amom: dois anos de um reinado perverso"
      },
      {
        "tempo": "31:31",
        "titulo": "Uma criança de oito anos no trono"
      },
      {
        "tempo": "35:35",
        "titulo": "Dependência inteira: Josias se abraçou com Deus"
      },
      {
        "tempo": "36:04",
        "titulo": "\"O meu professor é Deus\""
      },
      {
        "tempo": "43:28",
        "titulo": "Ministração e apelo"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "o-amigo-na-solidao",
    "videoId": "nzi7uJ-C_kU",
    "titulo": "O amigo na solidão",
    "local": "Carapicuíba",
    "evento": "Encontro de mulheres",
    "tema": "",
    "textoBase": "",
    "data": "2026-12-11",
    "duracaoMin": 40,
    "views": 21137,
    "introducao": [
      "Mensagem ministrada pelo Pb. Maurício Aguiar em Carapicuíba, no encontro de mulheres cujo tema foi \"Mulheres que declaram as obras da mão de Deus\", sobre o Salmo 19.",
      "Os historiadores divergem sobre quando Davi escreveu o Salmo 19 — se na juventude, cuidando do rebanho atrás do deserto, ou já na velhice. O certo é que ele tomou a própria natureza como pano de fundo e a apresentou como o mensageiro silencioso que declara a grandeza de Deus. No silêncio dos homens, toda a criação declara que Deus é grande.",
      "Declarar, na raiz da palavra, é manifestar publicamente. E uma das raízes do termo no grego descreve a profissão do escriba, aquele que escreve. Os céus são a inscrição de Deus — o Seu testamento, escrito com os próprios dedos, dizendo: sou grande.",
      "\"Os céus declaram a glória de Deus e o firmamento anuncia a obra das suas mãos.\" — Salmos 19.1",
      "Esta mensagem é sobre o que fala quando os homens se calam, e sobre a mulher que sai da presença de Deus sem o cântaro que trouxe."
    ],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Leitura — Salmo 19.1"
      },
      {
        "tempo": "03:11",
        "titulo": "O mensageiro silencioso dos céus"
      },
      {
        "tempo": "05:06",
        "titulo": "\"Louvai ao Senhor desde a terra\" — Salmo 148"
      },
      {
        "tempo": "11:28",
        "titulo": "A natureza geme e anuncia que Jesus volta"
      },
      {
        "tempo": "18:54",
        "titulo": "\"Necessário me é passar por Samaria\" — João 4"
      },
      {
        "tempo": "23:17",
        "titulo": "A água que jorra para a vida eterna"
      },
      {
        "tempo": "24:04",
        "titulo": "Gerizim ou Jerusalém: a pergunta da samaritana"
      },
      {
        "tempo": "24:33",
        "titulo": "\"É chegada a hora\": adoração em espírito e em verdade"
      },
      {
        "tempo": "29:23",
        "titulo": "Jesus liberta: a desprezada vira mensageira"
      },
      {
        "tempo": "30:51",
        "titulo": "A unção te justifica, não a tua condição"
      },
      {
        "tempo": "37:24",
        "titulo": "O cântaro que ficou na beira do poço"
      },
      {
        "tempo": "39:31",
        "titulo": "Apelo final"
      }
    ],
    "textosCitados": [
      "Salmos 19.1",
      "Salmos 148",
      "Salmos 147.4-5",
      "Mateus 24.7",
      "João 4 (a mulher do poço de Jacó)"
    ]
  },
  {
    "slug": "deus-esta-te-chamando",
    "videoId": "YHCmVQF6gB0",
    "titulo": "Deus está te chamando",
    "local": "Cortês",
    "evento": "Congresso de jovens",
    "tema": "Quando Deus chama",
    "textoBase": "",
    "data": "2025-12-10",
    "duracaoMin": 44,
    "views": 16324,
    "introducao": [],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Abertura: o preço de ser chamado"
      },
      {
        "tempo": "06:34",
        "titulo": "A responsabilidade desta geração com o evangelho"
      },
      {
        "tempo": "07:02",
        "titulo": "\"Combati o bom combate\" — 2 Timóteo 4.7"
      },
      {
        "tempo": "11:40",
        "titulo": "Timóteo, o auxiliar esforçado — Atos 19.22"
      },
      {
        "tempo": "17:47",
        "titulo": "O Espírito é quem elege e chama"
      },
      {
        "tempo": "18:21",
        "titulo": "A chamada de Timóteo começou por uma prova"
      },
      {
        "tempo": "19:02",
        "titulo": "Filho de pai grego: a barreira que Paulo enfrentou"
      },
      {
        "tempo": "25:22",
        "titulo": "Quem abraça o propósito não teme ser amassado"
      },
      {
        "tempo": "29:48",
        "titulo": "\"Fortalece-te\": a palavra que vira dinamite"
      },
      {
        "tempo": "30:40",
        "titulo": "Ninguém se autoempodera: permita ser empoderado"
      },
      {
        "tempo": "34:41",
        "titulo": "Pedro e o \"tu me amas?\""
      },
      {
        "tempo": "36:11",
        "titulo": "A sombra que curava em Jerusalém"
      },
      {
        "tempo": "41:19",
        "titulo": "Timóteo apedrejado: o tiro chegou até aqui"
      },
      {
        "tempo": "44:17",
        "titulo": "Apelo: tira a tampa do teu vaso"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "lute-pela-sua-heranca",
    "videoId": "D1FROJCj1uk",
    "titulo": "Lute pela sua herança",
    "local": "Barreiros",
    "evento": "",
    "tema": "",
    "textoBase": "",
    "data": "2025-10-13",
    "duracaoMin": 49,
    "views": 16223,
    "introducao": [],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Leitura — 1 Reis 21.1-3"
      },
      {
        "tempo": "05:22",
        "titulo": "O esforço que havia em plantar uma vinha"
      },
      {
        "tempo": "06:25",
        "titulo": "Nada no reino espiritual se conquista sem dor"
      },
      {
        "tempo": "11:11",
        "titulo": "Acabe, herdeiro de uma dinastia de usurpadores"
      },
      {
        "tempo": "11:54",
        "titulo": "Jezabel: a mulher que matou os profetas"
      },
      {
        "tempo": "17:40",
        "titulo": "A escolha desta geração: agradar Jezabel ou pagar o preço"
      },
      {
        "tempo": "18:22",
        "titulo": "\"O cordeiro será comido com ervas amargas\""
      },
      {
        "tempo": "23:40",
        "titulo": "Brasa na fogueira: tens lenha de reserva?"
      },
      {
        "tempo": "24:43",
        "titulo": "A herança de Nabote"
      },
      {
        "tempo": "30:39",
        "titulo": "O adversário não te persuade nas grandes coisas"
      },
      {
        "tempo": "34:49",
        "titulo": "\"Tenho vos chamado amigos\" — João 15.14-16"
      },
      {
        "tempo": "37:50",
        "titulo": "Ele não se envergonha de nos chamar irmãos"
      },
      {
        "tempo": "47:36",
        "titulo": "Apelo"
      },
      {
        "tempo": "49:07",
        "titulo": "Jesus sabe chamar o amigo para conversar"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "escolhido-ouca-essa-mensagem",
    "videoId": "akqZjU3cOrk",
    "titulo": "Escolhido, ouça essa mensagem",
    "local": "Cortês",
    "evento": "",
    "tema": "",
    "textoBase": "",
    "data": "2025-02-19",
    "duracaoMin": 43,
    "views": 15972,
    "introducao": [],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Leitura — 2 Timóteo 2.1"
      },
      {
        "tempo": "05:40",
        "titulo": "\"Combati o bom combate\" — 2 Timóteo 4.7"
      },
      {
        "tempo": "06:38",
        "titulo": "A igreja foi fundada para guerrear"
      },
      {
        "tempo": "11:43",
        "titulo": "Timóteo, o discípulo de boa fama — Atos 16.1-5"
      },
      {
        "tempo": "12:54",
        "titulo": "Quem deve falar por nós é o testemunho"
      },
      {
        "tempo": "17:05",
        "titulo": "A chamada de Timóteo começou por uma prova"
      },
      {
        "tempo": "17:56",
        "titulo": "Filho de pai grego: a circuncisão de Timóteo"
      },
      {
        "tempo": "24:16",
        "titulo": "Quem abraça o propósito não teme ser amassado"
      },
      {
        "tempo": "24:39",
        "titulo": "A timidez que Paulo repreendeu — 2 Timóteo 1.7"
      },
      {
        "tempo": "29:22",
        "titulo": "Ninguém se autoempodera: permita ser empoderado"
      },
      {
        "tempo": "30:19",
        "titulo": "\"Tira a tampa, que Jeová tem pólvora\""
      },
      {
        "tempo": "37:45",
        "titulo": "A carcaça é a primeira a se despedaçar"
      },
      {
        "tempo": "42:58",
        "titulo": "Apelo: tira a tua tampa"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "estais-cansada",
    "videoId": "EFX67vUhBrk",
    "titulo": "Estais cansada?",
    "local": "Tracunhaém",
    "evento": "Congresso de mulher",
    "tema": "",
    "textoBase": "",
    "data": "2026-01-03",
    "duracaoMin": 73,
    "views": 12065,
    "introducao": [],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Leitura — Neemias 6.9"
      },
      {
        "tempo": "05:27",
        "titulo": "O que as mãos significam na Bíblia"
      },
      {
        "tempo": "12:06",
        "titulo": "Neemias, \"consolo de Deus\", na fortaleza de Susã"
      },
      {
        "tempo": "17:17",
        "titulo": "Quem é responsável não se conforma com o caos"
      },
      {
        "tempo": "18:56",
        "titulo": "Um escravo inconformado diante de Artaxerxes"
      },
      {
        "tempo": "23:28",
        "titulo": "\"O Senhor foi bom comigo\""
      },
      {
        "tempo": "29:15",
        "titulo": "Ficar na brecha do muro — Ezequiel 22.30"
      },
      {
        "tempo": "31:07",
        "titulo": "Mãos emprestadas a Deus: Moisés intercede"
      },
      {
        "tempo": "37:21",
        "titulo": "Jesus: as mãos que curaram e abençoaram"
      },
      {
        "tempo": "40:16",
        "titulo": "Lidar com o ânimo do povo"
      },
      {
        "tempo": "47:03",
        "titulo": "A oração que conecta com a mente de Deus"
      },
      {
        "tempo": "48:27",
        "titulo": "Dissensões e protestos no meio do povo"
      },
      {
        "tempo": "53:46",
        "titulo": "Deus trabalha com as mãos que ele quer"
      },
      {
        "tempo": "1:00:44",
        "titulo": "Mãos cansadas — Hebreus 12.12"
      },
      {
        "tempo": "1:07:48",
        "titulo": "\"Esconde-te em mim\""
      },
      {
        "tempo": "1:12:04",
        "titulo": "Apelo"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "deus-de-oportunidades",
    "videoId": "KscYy9XUkOw",
    "titulo": "Deus de oportunidades",
    "local": "Escada",
    "evento": "Congresso unijovem",
    "tema": "Deus de oportunidades",
    "textoBase": "",
    "data": "2025-12-16",
    "duracaoMin": 70,
    "views": 10338,
    "introducao": [],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Abertura: \"Eu sou Deus de oportunidade\""
      },
      {
        "tempo": "05:52",
        "titulo": "Josias: \"o Senhor sustenta\""
      },
      {
        "tempo": "06:26",
        "titulo": "Havia um propósito eterno naquela existência"
      },
      {
        "tempo": "12:06",
        "titulo": "Jeroboão e o declínio espiritual de Israel"
      },
      {
        "tempo": "17:37",
        "titulo": "Ainda há exemplo bom para você seguir"
      },
      {
        "tempo": "18:24",
        "titulo": "Josias se apegou ao exemplo de Davi"
      },
      {
        "tempo": "23:33",
        "titulo": "Da casa de homicidas Deus faz nascer um piedoso"
      },
      {
        "tempo": "35:44",
        "titulo": "Os três degraus de 2 Reis 23.25"
      },
      {
        "tempo": "36:16",
        "titulo": "Cuidado com o pecado de estimação"
      },
      {
        "tempo": "41:12",
        "titulo": "Quando Deus fala e o jovem não dá ouvido"
      },
      {
        "tempo": "53:17",
        "titulo": "Sofonias e Jeremias no reinado de Josias"
      },
      {
        "tempo": "54:06",
        "titulo": "A geração que valoriza ouvir a voz de Deus"
      },
      {
        "tempo": "1:00:17",
        "titulo": "\"Eu vou restaurar o teu culto\""
      },
      {
        "tempo": "1:05:47",
        "titulo": "Os compartimentos que você não quer abrir"
      },
      {
        "tempo": "1:06:37",
        "titulo": "A reforma começa hoje"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "a-graca-abre-portas",
    "videoId": "E3GQRmqZBbE",
    "titulo": "A graça abre portas",
    "local": "Juazeiro",
    "evento": "Congresso da UAADEJ",
    "tema": "",
    "textoBase": "",
    "data": "2026-12-17",
    "duracaoMin": 51,
    "views": 7106,
    "introducao": [
      "Mensagem ministrada pelo Pb. Maurício Aguiar no Congresso da UAADEJ, em Juazeiro, sobre Daniel capítulo 1 e o tema do congresso: Escolhidos.",
      "Nem todos que foram levados para o palácio de Nabucodonosor tiveram seus nomes escritos na história. Quatro tiveram. A diferença não estava na linhagem, na aparência nem na inteligência — estava numa decisão tomada diante de uma mesa posta. Esta mensagem é sobre as expectativas de Deus sobre a nossa vida, e sobre a aliada que Ele manda na frente quando a porta não tem como ser aberta por nós.",
      "\"Ora, deu Deus a Daniel graça e misericórdia diante do chefe dos eunucos.\" — Daniel 1.9"
    ],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Meu salário aumentou e ninguém me avisou"
      },
      {
        "tempo": "01:22",
        "titulo": "Daniel 1 — a leitura do texto"
      },
      {
        "tempo": "03:00",
        "titulo": "O tema do congresso: Escolhidos"
      },
      {
        "tempo": "05:03",
        "titulo": "\"Não fostes vós que me escolhestes\""
      },
      {
        "tempo": "08:14",
        "titulo": "As expectativas de Deus sobre a sua vida"
      },
      {
        "tempo": "10:09",
        "titulo": "Os critérios da seleção"
      },
      {
        "tempo": "12:31",
        "titulo": "O convite do palácio"
      },
      {
        "tempo": "14:36",
        "titulo": "\"Proponho no meu coração não me contaminar\""
      },
      {
        "tempo": "16:10",
        "titulo": "Um tempo de divisor de águas"
      },
      {
        "tempo": "18:11",
        "titulo": "A graça, a aliada que só Deus manda nela"
      },
      {
        "tempo": "20:51",
        "titulo": "\"A minha graça vai abrir as portas que tu não pode abrir\""
      },
      {
        "tempo": "23:51",
        "titulo": "Ministração"
      },
      {
        "tempo": "29:48",
        "titulo": "Frutos que permaneçam"
      },
      {
        "tempo": "31:37",
        "titulo": "Raíssa, onze anos"
      },
      {
        "tempo": "34:55",
        "titulo": "\"Ele revela o profundo e o escondido\""
      },
      {
        "tempo": "38:01",
        "titulo": "Sem o louco e os seus sonhos"
      },
      {
        "tempo": "40:06",
        "titulo": "Esta geração será sacudida"
      },
      {
        "tempo": "42:53",
        "titulo": "Ministração"
      },
      {
        "tempo": "49:29",
        "titulo": "O apelo"
      }
    ],
    "textosCitados": [
      "Daniel 1",
      "1 Pedro 2.9",
      "João 15.16",
      "Daniel 1.9",
      "Daniel 2.22",
      "Romanos 11.33-36"
    ]
  },
  {
    "slug": "deus-nao-te-joga-fora",
    "videoId": "VtcFFqG10J8",
    "titulo": "Deus não te joga fora",
    "local": "",
    "evento": "",
    "tema": "",
    "textoBase": "",
    "data": "2026-12-09",
    "duracaoMin": 38,
    "views": 6994,
    "introducao": [],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Leitura — João 15.16"
      },
      {
        "tempo": "05:34",
        "titulo": "O fruto do Espírito no cotidiano"
      },
      {
        "tempo": "06:19",
        "titulo": "O agricultor escolhe a semente"
      },
      {
        "tempo": "07:33",
        "titulo": "A videira e a vara: \"sem mim nada podeis fazer\""
      },
      {
        "tempo": "11:25",
        "titulo": "\"Fui eu quem te chamei\""
      },
      {
        "tempo": "12:12",
        "titulo": "Escolher é separar: a lição do tomate"
      },
      {
        "tempo": "17:33",
        "titulo": "A primeira lei do reino é a dependência"
      },
      {
        "tempo": "18:16",
        "titulo": "Deus passa no fim da feira"
      },
      {
        "tempo": "19:11",
        "titulo": "\"Deus escolheu as coisas loucas do mundo\""
      },
      {
        "tempo": "23:22",
        "titulo": "Comprado por sangue: não tem mais preço"
      },
      {
        "tempo": "24:20",
        "titulo": "Quem é eleito é marcado"
      },
      {
        "tempo": "29:20",
        "titulo": "\"Fiquem em Jerusalém até descer o selo\""
      },
      {
        "tempo": "34:56",
        "titulo": "A chancela de Deus é irrevogável"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "deus-pode-te-chamar-de-amigo",
    "videoId": "WnUKup0Q3vI",
    "titulo": "Deus pode te chamar de amigo?",
    "local": "Paudalho",
    "evento": "Congresso de mulheres",
    "tema": "",
    "textoBase": "",
    "data": "2026-05-27",
    "duracaoMin": 57,
    "views": 6010,
    "introducao": [],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Abertura: Jesus pode te chamar de amiga?"
      },
      {
        "tempo": "05:22",
        "titulo": "A mulher grega de Marcos 7"
      },
      {
        "tempo": "06:22",
        "titulo": "Tiro e Sidom: uma terra de pranto"
      },
      {
        "tempo": "06:44",
        "titulo": "Uma terra que estava sob julgamento"
      },
      {
        "tempo": "12:59",
        "titulo": "O orgulho, o pecado de Tiro"
      },
      {
        "tempo": "17:56",
        "titulo": "Alexandre era só uma peça do xadrez de Deus"
      },
      {
        "tempo": "18:41",
        "titulo": "Jesus entra na casa e não quer ser notado"
      },
      {
        "tempo": "24:05",
        "titulo": "Uma mulher de fé"
      },
      {
        "tempo": "25:20",
        "titulo": "A fé vem pelo ouvir"
      },
      {
        "tempo": "29:27",
        "titulo": "O que contaram a ela sobre Jesus"
      },
      {
        "tempo": "35:17",
        "titulo": "Quem se humilha é como vento que bate na casa"
      },
      {
        "tempo": "41:16",
        "titulo": "Não deixe o orgulho ser barreira na adoração"
      },
      {
        "tempo": "48:56",
        "titulo": "\"Não seja como eu quero, mas como tu queres\""
      },
      {
        "tempo": "54:03",
        "titulo": "A menina no terraço: \"Mainha, tô boa\""
      },
      {
        "tempo": "56:47",
        "titulo": "Apelo"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "clamando-na-angustia",
    "videoId": "W4zWFjvYIeE",
    "titulo": "Clamando na Angústia",
    "local": "",
    "evento": "",
    "tema": "",
    "textoBase": "",
    "data": "2026-12-15",
    "duracaoMin": 42,
    "views": 5780,
    "introducao": [
      "CLAMANDO NA ANGÚSTIA | Pb. Maurício Aguiar",
      "Deus ouve o clamor daqueles que o buscam!",
      "Nesta poderosa mensagem, baseada no Salmo 18, o Pb. Maurício Aguiar nos ensina sobre o poder da oração em meio às angústias, às perseguições e às batalhas espirituais.",
      "Assim como Davi experimentou o livramento do Senhor, somos encorajados a permanecer firmes na fé, confiando que Deus é o nosso refúgio, nossa fortaleza e nosso libertador.",
      "“Na angústia invoquei ao Senhor, e clamei ao meu Deus.”",
      "Independentemente das circunstâncias que você esteja enfrentando, continue clamando e confiando no Senhor."
    ],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Introdução ao Salmo 18"
      },
      {
        "tempo": "02:26",
        "titulo": "O poder de invocar a Deus"
      },
      {
        "tempo": "04:29",
        "titulo": "O contexto das perseguições de Davi"
      },
      {
        "tempo": "16:15",
        "titulo": "As batalhas espirituais e o livramento divino"
      },
      {
        "tempo": "34:53",
        "titulo": "Ministração de vitória e oração final"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "queres-ser-exaltada",
    "videoId": "rra39oPJ12o",
    "titulo": "Queres ser exaltada",
    "local": "Jaboatão",
    "evento": "Congresso de mulheres",
    "tema": "O Chamado de Ester",
    "textoBase": "",
    "data": "2025-12-17",
    "duracaoMin": 50,
    "views": 5408,
    "introducao": [],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Leitura — Ester 4.14"
      },
      {
        "tempo": "06:28",
        "titulo": "O chamado de Deus precede a nossa vontade"
      },
      {
        "tempo": "07:13",
        "titulo": "Quem abraça o chamado se prepara para renúncias"
      },
      {
        "tempo": "13:36",
        "titulo": "Assuero: cento e oitenta dias de festa"
      },
      {
        "tempo": "20:22",
        "titulo": "Mardoqueu não baixa a cabeça para Hamã"
      },
      {
        "tempo": "20:54",
        "titulo": "Vasti, \"a melhor\", e Hadassa, a murta do deserto"
      },
      {
        "tempo": "27:37",
        "titulo": "Deus usa até a boca do ímpio: o conselho de Memucã"
      },
      {
        "tempo": "29:23",
        "titulo": "Hamã planeja, mas Deus se antecipa"
      },
      {
        "tempo": "34:43",
        "titulo": "Ester teve que perder a liberdade"
      },
      {
        "tempo": "35:08",
        "titulo": "Uma igreja dentro do palácio"
      },
      {
        "tempo": "41:15",
        "titulo": "\"Se eu morrer, morrerei\""
      },
      {
        "tempo": "42:38",
        "titulo": "Os metros mais difíceis: do quarto à sala do trono"
      },
      {
        "tempo": "47:57",
        "titulo": "Apelo"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "voce-e-forte",
    "videoId": "RUDeT0X_Gkw",
    "titulo": "Você é forte!",
    "local": "Tracunhaém",
    "evento": "",
    "tema": "",
    "textoBase": "",
    "data": "2025-06-19",
    "duracaoMin": 58,
    "views": 4757,
    "introducao": [
      "📌 Uma palavra de confronto, direção e avivamento para jovens cheios da Palavra e firmes na fé!"
    ],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Leitura — 1 João 2.14"
      },
      {
        "tempo": "07:12",
        "titulo": "Por que João escreveu de Éfeso"
      },
      {
        "tempo": "13:34",
        "titulo": "\"Provai os espíritos\" — 1 João 4.1"
      },
      {
        "tempo": "14:08",
        "titulo": "Nem tudo que veste a capa de Deus é de Deus"
      },
      {
        "tempo": "21:10",
        "titulo": "\"Saíram de nós, mas não eram de nós\""
      },
      {
        "tempo": "27:01",
        "titulo": "Enquanto a ferida não for tratada não há saúde"
      },
      {
        "tempo": "28:18",
        "titulo": "A guerra subiu de nível: o mundo a um clique"
      },
      {
        "tempo": "34:31",
        "titulo": "Fortes porque Jesus está em nós"
      },
      {
        "tempo": "35:06",
        "titulo": "\"Maior é o que está em vós\" — 1 João 4.4"
      },
      {
        "tempo": "35:56",
        "titulo": "\"Faremos nele morada\" — João 14.23"
      },
      {
        "tempo": "43:06",
        "titulo": "O que te livrou não foi a tua força"
      },
      {
        "tempo": "49:03",
        "titulo": "Apelo e batismo com o Espírito Santo"
      },
      {
        "tempo": "56:15",
        "titulo": "Louvor final"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "resista-ao-diabo",
    "videoId": "kpGVReKvnaE",
    "titulo": "Resista ao diabo",
    "local": "Cupira",
    "evento": "",
    "tema": "Preservando a Identidade",
    "textoBase": "Romanos 12:2",
    "data": "2025-10-09",
    "duracaoMin": 45,
    "views": 4195,
    "introducao": [
      "Nesta mensagem poderosa, o Pb. Maurício Aguiar na igreja cupira nos convida a refletir sobre a importância de não se conformar com este mundo, mas ser transformado pela renovação da mente, preservando a identidade que Deus nos deu.",
      "Em tempos de tantas influências e pressões, o cristão precisa permanecer firme em sua essência, guardando os valores do Reino e sendo luz em meio às trevas.",
      "🔖 Hashtags: #LouvorCristão #Adoração #MúsicaCristã #LouvorAoVivo #Fé #Oração #HinosDeAdoração #Pregação #Igreja #Jesus #Cristo #PalavraDeDeus #Evangelho #AdoraçãoAoVivo #Deus #assembleiadedeus #mauricioaguiar #preservandoaidentidade #romanos12 #gospel #pregacao #Deus #jesus #identidadeemcristo #fe #palavradeDeus #pentecostal #pregacaoassembleiadedeus #pernambucoparacristo"
    ],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Leitura — Romanos 12.2"
      },
      {
        "tempo": "06:35",
        "titulo": "\"Nova criatura\" — 2 Coríntios 5.17"
      },
      {
        "tempo": "07:09",
        "titulo": "É impossível abraçar a cruz e continuar o mesmo"
      },
      {
        "tempo": "13:50",
        "titulo": "Quem está no volante do teu carro?"
      },
      {
        "tempo": "14:53",
        "titulo": "\"Guiados pelo Espírito\" — Romanos 8.14-18"
      },
      {
        "tempo": "20:11",
        "titulo": "Uma vida marcada pela cruz"
      },
      {
        "tempo": "21:07",
        "titulo": "Vencer o mal com o bem — Romanos 12.21"
      },
      {
        "tempo": "27:29",
        "titulo": "A capacidade de amar sem limites"
      },
      {
        "tempo": "28:37",
        "titulo": "\"Abençoai os que vos perseguem\""
      },
      {
        "tempo": "29:06",
        "titulo": "Alegrar-se com quem se alegra"
      },
      {
        "tempo": "34:32",
        "titulo": "Judas era amigo de Jesus"
      },
      {
        "tempo": "35:03",
        "titulo": "Jesus convidou o falso para o banquete"
      },
      {
        "tempo": "36:00",
        "titulo": "\"Vou lavar os pés\""
      },
      {
        "tempo": "42:35",
        "titulo": "Não há mancha nas tuas mãos"
      },
      {
        "tempo": "44:22",
        "titulo": "Apelo"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "olhe-para-cima",
    "videoId": "5nMtrmez9c0",
    "titulo": "Olhe para Cima!",
    "local": "Moreno",
    "evento": "",
    "tema": "",
    "textoBase": "",
    "data": "2025-06-02",
    "duracaoMin": 62,
    "views": 3790,
    "introducao": [
      "Nesta impactante mensagem baseada em Colossenses 3:1-3, o Pb. Maurício Aguiar, na Moreno, nos exorta a manter os olhos fixos nas coisas do alto. Com sabedoria e autoridade espiritual, ele alerta sobre o perigo de viver com os olhos voltados para baixo — presos às coisas da terra — e nos lembra que nossa verdadeira vida está escondida com Cristo em Deus.",
      "📍 Igreja Evangélica Assembleia de Deus em Pernambuco 📅 Culto realizado em Moreno – PE 🎙 Pb. Maurício Aguiar"
    ],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Leitura — Colossenses 3.1-3"
      },
      {
        "tempo": "06:17",
        "titulo": "O que me encanta no céu é encontrar com ele"
      },
      {
        "tempo": "07:32",
        "titulo": "Os lírios do campo — Mateus 6.25-32"
      },
      {
        "tempo": "13:07",
        "titulo": "\"Assenta-te ao meu lado\": o Cristo entronizado"
      },
      {
        "tempo": "14:28",
        "titulo": "\"Olhe para mim\": a igreja que olha para cima"
      },
      {
        "tempo": "22:53",
        "titulo": "O trono de Apocalipse 4"
      },
      {
        "tempo": "27:51",
        "titulo": "Isaías viu embaixo, João viu em cima"
      },
      {
        "tempo": "28:10",
        "titulo": "Os vinte e quatro anciãos lançam as coroas"
      },
      {
        "tempo": "34:48",
        "titulo": "\"Quem é digno de abrir o livro?\" — Apocalipse 5"
      },
      {
        "tempo": "41:41",
        "titulo": "O cântico novo: reis e sacerdotes"
      },
      {
        "tempo": "48:32",
        "titulo": "Testemunho: a UTI e as plaquetas zeradas"
      },
      {
        "tempo": "49:02",
        "titulo": "\"O céu ainda governa\""
      },
      {
        "tempo": "55:42",
        "titulo": "A saída do hospital"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "pare-de-manha-o-ceu-e-real",
    "videoId": "AoNCp7hqIEc",
    "titulo": "Pare de manha, o Céu é real",
    "local": "Ipojuca",
    "evento": "",
    "tema": "",
    "textoBase": "",
    "data": "2025-03-12",
    "duracaoMin": 56,
    "views": 2941,
    "introducao": [],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Leitura — Hebreus 13.14"
      },
      {
        "tempo": "06:45",
        "titulo": "Não deixa a chama se apagar"
      },
      {
        "tempo": "07:17",
        "titulo": "O que Hebreus revela sobre Jesus, capítulo a capítulo"
      },
      {
        "tempo": "13:17",
        "titulo": "O investimento que o inferno faz nesta geração"
      },
      {
        "tempo": "14:26",
        "titulo": "Só vai sobreviver quem for resistente"
      },
      {
        "tempo": "20:15",
        "titulo": "\"Ainda não resististes até ao sangue\""
      },
      {
        "tempo": "20:56",
        "titulo": "\"Está consumado\": o modelo de quem subiu"
      },
      {
        "tempo": "27:35",
        "titulo": "Cuidado com os ventos de novidade"
      },
      {
        "tempo": "27:45",
        "titulo": "A mensagem do Calvário é simples"
      },
      {
        "tempo": "28:35",
        "titulo": "Tem culto que não é culto, é show"
      },
      {
        "tempo": "34:14",
        "titulo": "O altar como refúgio"
      },
      {
        "tempo": "38:04",
        "titulo": "\"No mundo tereis aflição\" — João 16.33"
      },
      {
        "tempo": "43:32",
        "titulo": "O céu só tem graça porque Jesus está lá"
      },
      {
        "tempo": "47:53",
        "titulo": "A geração que vai herdar o céu ama Jesus"
      },
      {
        "tempo": "50:39",
        "titulo": "Ministração final"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "oracao-da-meia-noite",
    "videoId": "DrqaYL_vdC4",
    "titulo": "Oração da meia-noite",
    "local": "",
    "evento": "",
    "tema": "",
    "textoBase": "",
    "data": "2026-12-22",
    "duracaoMin": 69,
    "views": 2828,
    "introducao": [
      "Transmissão ao vivo com o Pb. Maurício Aguiar: palavra e oração na virada da noite para a madrugada.",
      "Sem hora marcada para acabar e sem assunto combinado de antemão — é a live de quem chegou no fim do dia e ainda quer ouvir uma palavra antes de dormir. Se quiser, deixe o seu pedido de oração nos comentários.",
      "\"À meia-noite me levanto para te louvar, por causa dos teus justos juízos.\" Salmos 119.62"
    ],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Abertura da live"
      },
      {
        "tempo": "04:44",
        "titulo": "Hino: \"Se Cristo comigo vai\""
      },
      {
        "tempo": "15:33",
        "titulo": "Hino 131"
      },
      {
        "tempo": "23:29",
        "titulo": "Hino 58: \"Comigo está\""
      },
      {
        "tempo": "31:27",
        "titulo": "Leitura — Ezequiel 2.9-10"
      },
      {
        "tempo": "31:48",
        "titulo": "\"Eu te dei por atalaia\" — Ezequiel 3.17"
      },
      {
        "tempo": "32:30",
        "titulo": "Oração de gratidão"
      },
      {
        "tempo": "39:31",
        "titulo": "O templo em chamas: a frustração de Ezequiel"
      },
      {
        "tempo": "40:23",
        "titulo": "Os utensílios levados cativos"
      },
      {
        "tempo": "47:31",
        "titulo": "\"Não faltará a farinha da panela\""
      },
      {
        "tempo": "47:49",
        "titulo": "Chamados para viver de milagre"
      },
      {
        "tempo": "55:31",
        "titulo": "2027, ano de caminho novo"
      },
      {
        "tempo": "56:26",
        "titulo": "A revelação progressiva de Ezequiel"
      },
      {
        "tempo": "1:03:32",
        "titulo": "Oração final"
      },
      {
        "tempo": "1:09:09",
        "titulo": "Bênção e encerramento"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "iniciando-2027-em-oracao-e-louvor",
    "videoId": "LQrN5ukPSTA",
    "titulo": "Iniciando 2027 em oração e louvor",
    "local": "",
    "evento": "",
    "tema": "",
    "textoBase": "",
    "data": "2026-12-19",
    "duracaoMin": 86,
    "views": 2060,
    "introducao": [
      "Transmissão ao vivo com o Pb. Maurício Aguiar, sobre Atos 16 e a noite em que Paulo e Silas foram presos em Filipos.",
      "Eles tinham sido açoitados com varas, jogados no cárcere interior e com os pés presos no tronco. Era o lugar mais fundo da prisão, reservado para quem não tinha mais recurso nenhum. E foi dali, perto da meia-noite, que saiu louvor — e os outros presos escutavam. Esta conversa é sobre o que acontece quando alguém canta na hora em que tudo dizia para calar.",
      "\"Perto da meia-noite, Paulo e Silas oravam e cantavam hinos a Deus, e os outros presos os escutavam.\" — Atos 16.25",
      "TEXTOS Atos 16.16-34 · Salmos 42.8 · Salmos 30.5 · Jó 35.10"
    ],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Abertura da live"
      },
      {
        "tempo": "06:38",
        "titulo": "Hino: \"Solta o cabo da tua barca\""
      },
      {
        "tempo": "09:53",
        "titulo": "Hino 491"
      },
      {
        "tempo": "18:06",
        "titulo": "Hino: \"Cristo, pensa em mim\""
      },
      {
        "tempo": "26:53",
        "titulo": "Leitura — Salmo 91.1-7"
      },
      {
        "tempo": "35:41",
        "titulo": "\"Ele é o meu Deus\": relacionamento pessoal"
      },
      {
        "tempo": "35:57",
        "titulo": "Os ataques que vieram durante o ano"
      },
      {
        "tempo": "44:43",
        "titulo": "Contra ti não há encantamento nem adivinhação"
      },
      {
        "tempo": "45:11",
        "titulo": "\"Mil cairão ao teu lado\""
      },
      {
        "tempo": "45:47",
        "titulo": "Os tipos de perigo que o salmo descreve"
      },
      {
        "tempo": "52:57",
        "titulo": "Um muro de fogo ao redor da casa"
      },
      {
        "tempo": "53:52",
        "titulo": "Um exército inteiro para pegar um homem só"
      },
      {
        "tempo": "54:19",
        "titulo": "A armadura de Deus contra armas carnais"
      },
      {
        "tempo": "1:03:07",
        "titulo": "\"Maior é quem habita em ti\""
      },
      {
        "tempo": "1:12:29",
        "titulo": "Ministração pela fé"
      },
      {
        "tempo": "1:20:55",
        "titulo": "Oração final"
      },
      {
        "tempo": "1:26:05",
        "titulo": "Bênção e encerramento"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "perto-da-meia-noite-paulo-e-silas-cantavam",
    "videoId": "HbkyBy419k8",
    "titulo": "Perto da meia-noite, Paulo e Silas cantavam",
    "local": "",
    "evento": "",
    "tema": "",
    "textoBase": "",
    "data": "2026-12-17",
    "duracaoMin": 53,
    "views": 1211,
    "introducao": [
      "Transmissão ao vivo com o Pb. Maurício Aguiar, sobre Atos 16 e a noite em que Paulo e Silas foram presos em Filipos.",
      "Eles tinham sido açoitados com varas, jogados no cárcere interior e com os pés presos no tronco. Era o lugar mais fundo da prisão, reservado para quem não tinha mais recurso nenhum. E foi dali, perto da meia-noite, que saiu louvor — e os outros presos escutavam. Esta conversa é sobre o que acontece quando alguém canta na hora em que tudo dizia para calar.",
      "\"Perto da meia-noite, Paulo e Silas oravam e cantavam hinos a Deus, e os outros presos os escutavam.\" — Atos 16.25",
      "TEXTOS Atos 16.16-34 · Salmos 42.8 · Salmos 30.5 · Jó 35.10"
    ],
    "topicos": [],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Abertura da live"
      },
      {
        "tempo": "04:25",
        "titulo": "Hino: \"Firme nas promessas de Jesus\""
      },
      {
        "tempo": "14:01",
        "titulo": "Hino 310 e oração pelos irmãos de São Paulo"
      },
      {
        "tempo": "20:23",
        "titulo": "Leitura — Juízes 5.15-18"
      },
      {
        "tempo": "27:29",
        "titulo": "Nem todos abraçaram a causa"
      },
      {
        "tempo": "27:44",
        "titulo": "Rúben e Dã: os que ficaram nos navios"
      },
      {
        "tempo": "28:39",
        "titulo": "Zebulom e Naftali expuseram a vida à morte"
      },
      {
        "tempo": "34:39",
        "titulo": "\"Quem impede a minha marcha?\""
      },
      {
        "tempo": "42:16",
        "titulo": "Pedidos de oração dos irmãos"
      },
      {
        "tempo": "48:37",
        "titulo": "Oração final"
      },
      {
        "tempo": "52:56",
        "titulo": "Bênção e encerramento"
      }
    ],
    "textosCitados": []
  },
  {
    "slug": "escolhas-improvaveis",
    "videoId": "J9M-HxuGJms",
    "titulo": "Escolhas improváveis",
    "local": "",
    "evento": "",
    "tema": "",
    "textoBase": "",
    "data": "2026-12-07",
    "duracaoMin": 44,
    "views": 1013,
    "introducao": [
      "ESCOLHAS IMPROVÁVEIS | Pb. Maurício Aguiar",
      "Deus não escolhe segundo os critérios humanos. Ele vê além da nossa origem, da nossa história e das circunstâncias que nos cercam. Aquilo que parece improvável aos olhos das pessoas pode fazer parte de um grande propósito nas mãos de Deus.",
      "Nesta mensagem, baseada em João 1:43-45, compartilho uma reflexão sobre o chamado de Filipe e como Jesus foi ao encontro de alguém que talvez muitos não considerassem uma escolha provável.",
      "A história de Filipe nos ensina que Deus não está limitado pelos lugares de onde viemos, pelos julgamentos das pessoas ou pelas nossas próprias limitações.",
      "Nesta pregação, você vai refletir sobre:",
      "Em João 6, também vemos que aquilo que parecia insuficiente nas mãos humanas se tornou instrumento de um grande milagre. Quando confiamos em Deus, descobrimos que Ele é capaz de fazer muito além daquilo que conseguimos calcular.",
      "Que esta palavra fortaleça sua fé, renove suas forças e faça você compreender que Deus ainda chama, capacita e transforma pessoas para cumprir os Seus propósitos."
    ],
    "topicos": [
      "Como Deus escolhe pessoas que parecem improváveis aos olhos humanos",
      "O chamado de Filipe e o poder transformador de Jesus",
      "A importância de confiar em Deus acima dos cálculos humanos",
      "Como abandonar as dúvidas e depender do poder de Deus",
      "A necessidade de receber o renovo de Deus para cumprir o Seu propósito",
      "Deixe seu gostei",
      "Inscreva-se no canal",
      "Compartilhe esta pregação com alguém",
      "Escreva nos comentários o que Deus falou com você através desta palavra"
    ],
    "capitulos": [
      {
        "tempo": "00:00",
        "titulo": "Leitura — João 1.43-45"
      },
      {
        "tempo": "06:24",
        "titulo": "Paulo, o ex-perseguidor: as escolhas excêntricas de Jesus"
      },
      {
        "tempo": "07:18",
        "titulo": "A Galileia, terra de sombra de morte"
      },
      {
        "tempo": "13:14",
        "titulo": "\"Tu és um achado de Deus\""
      },
      {
        "tempo": "15:13",
        "titulo": "Portas espirituais sendo abertas"
      },
      {
        "tempo": "20:10",
        "titulo": "\"Manda o povo sentar\": a proposta de Jesus"
      },
      {
        "tempo": "21:00",
        "titulo": "Cinco mil homens, sem contar mulheres e crianças"
      },
      {
        "tempo": "21:23",
        "titulo": "A incredulidade nos faz calcular"
      },
      {
        "tempo": "27:30",
        "titulo": "\"Sou eu enchendo o teu cesto\""
      },
      {
        "tempo": "37:35",
        "titulo": "Ministração: a dispensa está cheia"
      },
      {
        "tempo": "42:31",
        "titulo": "Tira a tampa do teu cesto"
      },
      {
        "tempo": "43:07",
        "titulo": "Quem está cheio transborda"
      }
    ],
    "textosCitados": []
  }
];
