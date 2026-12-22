// Peças repetidas das páginas de ferramenta: endereços nas 3 línguas e dados estruturados.
import { u } from './util';
import { T, PAGINAS, tr, type Lang } from './i18n';
import { ROTAS_FERRAMENTAS } from './rotas-conta';

type Rotas = Readonly<Record<Lang, string>>;
export const alternativas = (r: Rotas) => ({ pt: u(r.pt), en: u(r.en), es: u(r.es) });
export const nomeFerramentas = (lang: Lang) => tr(lang, { pt: 'Ferramentas', en: 'Tools', es: 'Herramientas' });

export function jsonldFerramenta(lang: Lang, site: URL | undefined, rotas: Rotas, titulo: string, perguntas: { p: string; r: string }[]) {
  const abs = (c: string) => new URL(c, site).href;
  return [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: T[lang].inicio, item: abs(u(PAGINAS.inicio[lang])) },
      { '@type': 'ListItem', position: 2, name: nomeFerramentas(lang), item: abs(u(ROTAS_FERRAMENTAS[lang])) },
      { '@type': 'ListItem', position: 3, name: titulo, item: abs(u(rotas[lang])) },
    ] },
    ...(perguntas.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: perguntas.map((q) => ({ '@type': 'Question', name: q.p, acceptedAnswer: { '@type': 'Answer', text: q.r } })) }] : []),
  ];
}
