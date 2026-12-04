import rss from '@astrojs/rss';
import { SITE } from '../../../site.config.mjs';
import { todasDicas, linkDica } from '../../lib/util';

export async function GET(context) {
  const dicas = await todasDicas('es');
  return rss({
    title: `${SITE.nome} (Español)`,
    description: 'Trucos, easter eggs, secretos y consejos de dinero de GTA 6 para PS5 y Xbox, revisados en videos de gameplay antes de publicarse.',
    site: context.site,
    items: dicas.slice(0, 50).map((d) => ({
      title: d.data.titulo,
      description: d.data.resumo,
      pubDate: d.data.atualizado_em,
      link: linkDica(d),
    })),
    customData: '<language>es</language>',
  });
}
