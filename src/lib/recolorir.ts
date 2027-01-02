import { TEMA_PADRAO, type TemaArte } from "@/lib/compartilhar";

/**
 * Recoloração do cartaz no navegador.
 *
 * O site guarda UMA arte por dia, em preto, gerada pelo Pillow em
 * `scripts/palavra_cartao.py`. As outras cores saem dela aqui, no cliente.
 *
 * Por que recolorir em vez de desenhar: redesenhar no canvas exigiria
 * reimplementar a quebra de linha, o corpo que se ajusta ao vão, o tracking e
 * a entrelinha que o gerador faz — duas implementações do mesmo cartaz que
 * divergem na primeira vez que uma for ajustada. Recolorindo, o layout É o do
 * gerador, pixel a pixel, e não há deriva possível.
 *
 * Como funciona: o cartaz é texto chapado sobre fundo chapado, então cada
 * pixel é uma mistura entre a cor do fundo e a do texto. A luminância diz a
 * proporção, e ela carrega de graça o cinza da data, o filete e o antialias
 * das letras. O amarelo da referência bíblica é o único que não entra nessa
 * régua: ele é reconhecido pela cor (azul muito abaixo do vermelho e do
 * verde) e trocado pelo destaque da paleta.
 */

type RGB = readonly [number, number, number];

interface Paleta {
  fundo: RGB;
  texto: RGB;
  destaque: RGB;
}

/** As mesmas paletas de `scripts/palavra_cartao.py`. */
const PALETAS: Record<Exclude<TemaArte, typeof TEMA_PADRAO>, Paleta> = {
  azul: { fundo: [214, 231, 245], texto: [14, 35, 58], destaque: [26, 105, 175] },
  creme: { fundo: [242, 234, 223], texto: [38, 30, 22], destaque: [154, 107, 31] },
  noite: { fundo: [14, 27, 42], texto: [242, 246, 250], destaque: [127, 194, 245] },
};

// O amarelo da casa, (217, 220, 12): a diferença entre o menor de R/G e o B
// mede o quanto um pixel puxa para ele, e a luminância dele é o teto da
// escala, para o antialise do amarelo contra o preto cair certo.
const AMARELO_DIFERENCA = 205;
const AMARELO_LUMINANCIA = 0.801;

function luminancia(r: number, g: number, b: number): number {
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

const cache = new Map<string, Promise<Blob>>();

/**
 * Devolve o cartaz de `url` na cor `tema`. O resultado fica em cache: a mesma
 * arte na mesma cor não é recalculada quando a pessoa vai e volta no seletor.
 */
export function recolorir(url: string, tema: TemaArte): Promise<Blob> {
  const chave = `${url}|${tema}`;
  const guardado = cache.get(chave);
  if (guardado) return guardado;

  const tarefa = (async () => {
    if (tema === TEMA_PADRAO) {
      const resposta = await fetch(url);
      if (!resposta.ok) throw new Error(`arte indisponível: ${url}`);
      return resposta.blob();
    }

    const paleta = PALETAS[tema];
    const imagem = await carregar(url);

    const tela = document.createElement("canvas");
    tela.width = imagem.naturalWidth;
    tela.height = imagem.naturalHeight;
    const pincel = tela.getContext("2d", { willReadFrequently: false });
    if (!pincel) throw new Error("canvas indisponível");
    pincel.drawImage(imagem, 0, 0);

    const quadro = pincel.getImageData(0, 0, tela.width, tela.height);
    const px = quadro.data;
    const [fr, fg, fb] = paleta.fundo;
    const [tr, tg, tb] = paleta.texto;
    const [dr, dg, db] = paleta.destaque;

    for (let i = 0; i < px.length; i += 4) {
      // `!` porque o laco anda de 4 em 4 dentro do comprimento: os tres
      // canais existem sempre, e checar 2 milhoes de vezes nao paga.
      const r = px[i]!;
      const g = px[i + 1]!;
      const b = px[i + 2]!;

      const lum = luminancia(r, g, b);
      // Quanto este pixel puxa para o amarelo da casa, de 0 a 1.
      const amarelo = Math.min(1, Math.max(0, (Math.min(r, g) - b) / AMARELO_DIFERENCA));
      // Dentro do amarelo, quanto ele já saiu do fundo (antialias das bordas).
      const forca = Math.min(1, lum / AMARELO_LUMINANCIA);

      const neutroR = fr + (tr - fr) * lum;
      const neutroG = fg + (tg - fg) * lum;
      const neutroB = fb + (tb - fb) * lum;

      const destaqueR = fr + (dr - fr) * forca;
      const destaqueG = fg + (dg - fg) * forca;
      const destaqueB = fb + (db - fb) * forca;

      px[i] = neutroR + (destaqueR - neutroR) * amarelo;
      px[i + 1] = neutroG + (destaqueG - neutroG) * amarelo;
      px[i + 2] = neutroB + (destaqueB - neutroB) * amarelo;
    }

    pincel.putImageData(quadro, 0, 0);
    return await paraBlob(tela);
  })();

  cache.set(chave, tarefa);
  // Um erro de rede não pode envenenar o cache: a próxima tentativa refaz.
  void tarefa.catch(() => cache.delete(chave));
  return tarefa;
}

function carregar(url: string): Promise<HTMLImageElement> {
  return new Promise((resolver, rejeitar) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolver(img);
    img.onerror = () => rejeitar(new Error(`não carregou: ${url}`));
    img.src = url;
  });
}

function paraBlob(tela: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolver, rejeitar) => {
    tela.toBlob((b) => (b ? resolver(b) : rejeitar(new Error("canvas sem blob"))), "image/png");
  });
}
