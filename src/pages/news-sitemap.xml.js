// Mapa de notícias do Google News: as notícias e rumores publicados e as dicas descobertas nas últimas 48 horas,
// contadas a partir do momento do build (o Google ignora o que for mais velho que 2 dias).
// Sem dica nova nesse intervalo, sai um urlset vazio, que continua válido.
import { SITE } from '../../site.config.mjs';
import { noGoogle } from '../lib/googleFica';
import { todasDicas, linkDica, langDe } from '../lib/util';
import { todasNoticias, linkNoticia, langDaNoticia } from '../lib/noticias';

const JANELA_MS = 48 * 60 * 60 * 1000;

const xml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

// ISO 8601 com fuso (UTC, "Z"), sem os milissegundos
const iso = (d) => d.toISOString().replace(/\.\d{3}Z$/, 'Z');

export async function GET(context) {
  const agora = Date.now();
  const langs = ['pt', 'en', 'es'];
  const dicas = (await Promise.all(langs.map(todasDicas))).flat()
    .filter((d) => !d.id.startsWith('exemplos/'))
    .map((d) => ({ link: linkDica(d), lang: langDe(d), data: d.data.descoberto_em, titulo: d.data.titulo }));
  const noticias = (await Promise.all(langs.map(todasNoticias))).flat()
    .map((n) => ({ link: linkNoticia(n), lang: langDaNoticia(n), data: n.data.publicado_em, titulo: n.data.titulo }));

  const itens = [...noticias, ...dicas]
    .filter((d) => noGoogle(d.link))
    .filter((d) => d.data.getTime() <= agora && agora - d.data.getTime() <= JANELA_MS)
    .sort((a, b) => b.data.getTime() - a.data.getTime())
    .map((d) => {
      const loc = new URL(d.link, context.site).href;
      return `  <url>
    <loc>${xml(loc)}</loc>
    <news:news>
      <news:publication>
        <news:name>${xml(SITE.nome)}</news:name>
        <news:language>${d.lang}</news:language>
      </news:publication>
      <news:publication_date>${iso(d.data)}</news:publication_date>
      <news:title>${xml(d.titulo)}</news:title>
    </news:news>
  </url>`;
    })
    .join('\n');

  const corpo = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${itens ? itens + '\n' : ''}</urlset>
`;
  return new Response(corpo, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
