import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";
import { pregacoes } from "@/data/pregacoes";
import { dias } from "@/data/devocional";

const BASE_URL = "https://mauricioaguiar.lovable.app";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        if (!BASE_URL) {
          return new Response("Sitemap domain not configured", {
            status: 503,
            headers: { "Cache-Control": "no-store" },
          });
        }
        const router = await getRouterInstance();
        // sitemapStaticPaths ignora rotas dinamicas (ver src/lib/sitemap.ts), entao as
        // paginas de /pregacoes/$slug entram aqui, uma por pregacao.
        const entries: SitemapEntry[] = [
          ...sitemapStaticPaths(router).map((path) => ({ path })),
          ...pregacoes.map((p) => ({ path: `/pregacoes/${p.slug}` })),
          ...dias.map((d) => ({ path: `/palavra-de-cada-dia/${d.data}`, lastmod: d.data })),
        ];
        if (entries.length === 0) {
          return new Response(
            'No pages are included in this sitemap. Check route decisions and ancestor exclusions. Setting "exclude-subtree" on the root excludes the entire site.',
            { status: 404, headers: { "Cache-Control": "no-store" } },
          );
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
