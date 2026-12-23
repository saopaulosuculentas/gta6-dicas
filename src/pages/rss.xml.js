import rss from '@astrojs/rss';
import { SITE } from '../../site.config.mjs';
import { todasDicas, linkDica } from '../lib/util';
import { todasNoticias, linkNoticia, rotulo } from '../lib/noticias';

export async function GET(context) {
  const dicas = await todasDicas();
  const noticias = await todasNoticias('pt');
  return rss({
    title: SITE.nome,
    description: SITE.descricao,
    site: context.site,
    items: [
      ...noticias.map((n) => ({ title: `[${rotulo(n)}] ${n.data.titulo}`, description: n.data.resumo, pubDate: n.data.publicado_em, link: linkNoticia(n) })),
      ...dicas.map((d) => ({ title: d.data.titulo, description: d.data.resumo, pubDate: d.data.atualizado_em, link: linkDica(d) })),
    ]
      .sort((a, b) => b.pubDate - a.pubDate)
      .slice(0, 50),
    customData: '<language>pt-BR</language>',
  });
}
