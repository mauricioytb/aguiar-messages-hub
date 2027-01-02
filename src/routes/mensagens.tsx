import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * `/mensagens` e `/pregacoes` eram a mesma coisa com dois nomes.
 *
 * A página antiga listava os vídeos do canal sob o título "Pregações
 * Evangélicas", enquanto `/pregacoes` listava as que têm página própria. Duas
 * entradas no menu para o mesmo assunto, dois títulos quase iguais brigando
 * entre si na busca, e nenhuma pista para o visitante sobre qual abrir. As
 * duas viraram uma só, em `/pregacoes`, com as pregações que têm página no
 * alto e o resto do canal embaixo.
 *
 * A rota fica de pé como redirecionamento porque o endereço já circulou: em
 * descrição de vídeo, em mensagem encaminhada e no que já foi visitado.
 */
export const Route = createFileRoute("/mensagens")({
  // Fora do sitemap: o que se indexa e o destino, nao o atalho.
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/pregacoes", replace: true });
  },
});
