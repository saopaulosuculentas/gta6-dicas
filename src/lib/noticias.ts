// Notícias e rumores: seção à parte das dicas. Uma fonte basta, por isso não tem selo "confirmado".
// O tipo (oficial, notícia ou rumor) aparece na etiqueta e a página sempre diz quem publicou.
import { getCollection, type CollectionEntry } from 'astro:content';
import { u } from './util';
import { LANGS, tr, type Lang } from './i18n';

export type Noticia = CollectionEntry<'noticias'> | CollectionEntry<'noticiasEn'> | CollectionEntry<'noticiasEs'>;
export type TipoNoticia = Noticia['data']['tipo'];
export type AssuntoNoticia = Noticia['data']['assunto'];

export const ROTAS_NOTICIAS: Record<Lang, string> = { pt: '/noticias-e-rumores/', en: '/en/news-and-rumors/', es: '/es/noticias-y-rumores/' };

export async function todasNoticias(lang: Lang = 'pt'): Promise<Noticia[]> {
  const l: Noticia[] = lang === 'en' ? await getCollection('noticiasEn') : lang === 'es' ? await getCollection('noticiasEs') : await getCollection('noticias');
  // a mais nova é a que saiu por último na fonte; empate vai para a que publicamos por último
  return l.sort((a, b) => dataDaFonte(b).getTime() - dataDaFonte(a).getTime() || b.data.publicado_em.getTime() - a.data.publicado_em.getTime());
}

export const langDaNoticia = (n: Noticia): Lang => (n.collection === 'noticiasEn' ? 'en' : n.collection === 'noticiasEs' ? 'es' : 'pt');
export const linkNoticia = (n: Noticia) => u(`${ROTAS_NOTICIAS[langDaNoticia(n)]}${n.id}/`);
/** Data da matéria mais nova que a notícia usa. */
export const dataDaFonte = (n: Noticia) => new Date(Math.max(...n.data.fontes.map((f) => f.data.getTime())));

/** A mesma notícia nas outras línguas, ligada pelo nome do arquivo em português. */
export async function alternativaNoticia(n: Noticia): Promise<Partial<Record<Lang, string>>> {
  const lang = langDaNoticia(n);
  const raiz = lang === 'pt' ? n.id : n.data.pt;
  const saida: Partial<Record<Lang, string>> = {};
  if (!raiz) return saida;
  for (const l of LANGS) {
    if (l === lang) continue;
    const v = (await todasNoticias(l)).find((x) => (l === 'pt' ? x.id : x.data.pt) === raiz);
    if (v) saida[l] = linkNoticia(v);
  }
  return saida;
}

const TIPOS: Record<TipoNoticia, Record<Lang, string>> = {
  oficial: { pt: 'Oficial', en: 'Official', es: 'Oficial' },
  noticia: { pt: 'Notícia', en: 'News', es: 'Noticia' },
  rumor: { pt: 'Rumor', en: 'Rumor', es: 'Rumor' },
};
const DESFECHOS: Record<NonNullable<Noticia['data']['desfecho']>, Record<Lang, string>> = {
  confirmado: { pt: 'Rumor confirmado', en: 'Rumor confirmed', es: 'Rumor confirmado' },
  desmentido: { pt: 'Desmentido', en: 'Debunked', es: 'Desmentido' },
};
const ASSUNTOS: Record<AssuntoNoticia, Record<Lang, string>> = {
  'gta-6': { pt: 'GTA 6', en: 'GTA 6', es: 'GTA 6' },
  'gta-online': { pt: 'GTA Online', en: 'GTA Online', es: 'GTA Online' },
  ports: { pt: 'PC e ports', en: 'PC and ports', es: 'PC y ports' },
  rockstar: { pt: 'Rockstar', en: 'Rockstar', es: 'Rockstar' },
  'take-two': { pt: 'Take-Two', en: 'Take-Two', es: 'Take-Two' },
};
export const ORDEM_TIPOS = Object.keys(TIPOS) as TipoNoticia[];
export const ORDEM_ASSUNTOS = Object.keys(ASSUNTOS) as AssuntoNoticia[];
export const nomeTipoNoticia = (t: TipoNoticia, lang: Lang) => TIPOS[t][lang];
export const nomeAssunto = (a: AssuntoNoticia, lang: Lang) => ASSUNTOS[a][lang];
export const rotulo = (n: Noticia) => (n.data.desfecho ? DESFECHOS[n.data.desfecho] : TIPOS[n.data.tipo])[langDaNoticia(n)];

/** O aviso que abre cada página: deixa claro o que é fato e o que é conversa. */
export const avisoNoticia = (n: Noticia): string => {
  const lang = langDaNoticia(n);
  const quem = [...new Set(n.data.fontes.map((f) => f.canal))].join(', ');
  if (n.data.desfecho === 'desmentido') return tr(lang, { pt: 'Este rumor caiu. A página fica no ar para registro.', en: 'This rumor turned out to be false. We keep the page for the record.', es: 'Este rumor resultó falso. La página queda como registro.' });
  if (n.data.desfecho === 'confirmado') return tr(lang, { pt: 'Começou como rumor e depois foi confirmado.', en: 'This started as a rumor and was later confirmed.', es: 'Empezó como rumor y después se confirmó.' });
  if (n.data.tipo === 'rumor') return tr(lang, { pt: `Isto é um rumor: a Rockstar não confirmou. Quem publicou: ${quem}.`, en: `This is a rumor: Rockstar has not confirmed it. Reported by: ${quem}.`, es: `Esto es un rumor: Rockstar no lo confirmó. Quién lo publicó: ${quem}.` });
  if (n.data.tipo === 'oficial') return tr(lang, { pt: `Informação oficial. De onde veio: ${quem}.`, en: `Official information. Where it came from: ${quem}.`, es: `Información oficial. De dónde salió: ${quem}.` });
  if (n.data.fontes.every((f) => f.tipo === 'youtube')) return tr(lang, { pt: `Notícia tirada de vídeo. Quem publicou: ${quem}.`, en: `Report based on video. Published by: ${quem}.`, es: `Noticia sacada de video. Quién lo publicó: ${quem}.` });
  return tr(lang, { pt: `Notícia de imprensa. Quem publicou: ${quem}.`, en: `Press report. Reported by: ${quem}.`, es: `Noticia de prensa. Quién la publicó: ${quem}.` });
};

export const TN = {
  pt: {
    nome: 'Notícias e rumores',
    titulo: 'Notícias e rumores do GTA 6',
    tituloSeo: 'GTA 6: notícias e rumores de hoje',
    descricao: 'As notícias mais novas do GTA 6, do GTA Online, da Rockstar e da Take-Two, e os rumores sobre PC e outros ports, sempre com o nome de quem publicou.',
    lide: 'O que saiu de mais novo sobre o GTA 6, o GTA Online, os ports, a Rockstar e a Take-Two.',
    regra: 'Nesta página uma fonte já basta, então leia a etiqueta antes de acreditar.',
    oficial: 'a Rockstar ou a Take-Two disse.',
    noticia: 'um site de imprensa apurou e publicou.',
    rumor: 'ninguém confirmou ainda. Pode ser que nunca aconteça.',
    comoLer: 'Como ler a etiqueta',
    todas: 'Tudo',
    todosAssuntos: 'Todos os assuntos',
    filtrarTipo: 'Filtrar por tipo',
    filtrarAssunto: 'Filtrar por assunto',
    nada: 'Nenhuma notícia com esse filtro agora.',
    mais: 'Mais notícias e rumores',
    verTodas: 'Ver todas →',
    saiuEm: 'Saiu em',
    ondeSaiu: 'De onde veio',
    dicas: 'Está procurando dica conferida? Os guias do site usam outra regra: duas fontes ou uma oficial.',
    verificamos: 'Como verificamos',
    compartilhar: 'Manda para quem está acompanhando:',
  },
  en: {
    nome: 'News and rumors',
    titulo: 'GTA 6 news and rumors',
    tituloSeo: 'GTA 6 News and Rumors Today',
    descricao: 'The latest GTA 6, GTA Online, Rockstar and Take-Two news, plus rumors about the PC version and other ports, always with the name of whoever reported it.',
    lide: 'The latest on GTA 6, GTA Online, ports, Rockstar and Take-Two.',
    regra: 'One source is enough on this page, so read the label before you believe it.',
    oficial: 'Rockstar or Take-Two said it.',
    noticia: 'a news outlet reported it.',
    rumor: 'nobody has confirmed it yet. It may never happen.',
    comoLer: 'How to read the label',
    todas: 'All',
    todosAssuntos: 'All topics',
    filtrarTipo: 'Filter by type',
    filtrarAssunto: 'Filter by topic',
    nada: 'Nothing with that filter right now.',
    mais: 'More news and rumors',
    verTodas: 'See all →',
    saiuEm: 'Reported',
    ondeSaiu: 'Sources',
    dicas: 'Looking for checked tips? Our guides follow a stricter rule: two sources, or an official one.',
    verificamos: 'How we verify',
    compartilhar: 'Send it to someone who is following this:',
  },
  es: {
    nome: 'Noticias y rumores',
    titulo: 'Noticias y rumores de GTA 6',
    tituloSeo: 'GTA 6: noticias y rumores de hoy',
    descricao: 'Las noticias más nuevas de GTA 6, GTA Online, Rockstar y Take-Two, y los rumores sobre PC y otros ports, siempre con el nombre de quien lo publicó.',
    lide: 'Lo más nuevo sobre GTA 6, GTA Online, los ports, Rockstar y Take-Two.',
    regra: 'En esta página basta una fuente, así que lee la etiqueta antes de creerlo.',
    oficial: 'lo dijo Rockstar o Take-Two.',
    noticia: 'lo publicó un medio de prensa.',
    rumor: 'nadie lo confirmó todavía. Puede que nunca pase.',
    comoLer: 'Cómo leer la etiqueta',
    todas: 'Todo',
    todosAssuntos: 'Todos los temas',
    filtrarTipo: 'Filtrar por tipo',
    filtrarAssunto: 'Filtrar por tema',
    nada: 'No hay noticias con ese filtro ahora.',
    mais: 'Más noticias y rumores',
    verTodas: 'Ver todas →',
    saiuEm: 'Salió el',
    ondeSaiu: 'De dónde salió',
    dicas: '¿Buscas guías revisadas? Nuestras guías usan otra regla: dos fuentes o una oficial.',
    verificamos: 'Cómo verificamos',
    compartilhar: 'Pásaselo a quien esté siguiendo el tema:',
  },
} as const;
