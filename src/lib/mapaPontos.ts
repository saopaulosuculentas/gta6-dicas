// Pontos do mapa completo (tudo o que está confirmado no site e tem lugar no mapa), além das lojas de roupa.
// Dados: src/data/mapa-pontos.json, gerado por agente/mapa_pontos.py a partir das dicas confirmadas.
import dados from '../data/mapa-pontos.json';
import type { Lang } from './i18n';
import { linkSlug, u } from './util';

type Txt = { pt: string; en: string; es: string };
export type PontoMapa = {
  id: string;
  categoria: string;
  titulo: Txt;
  resumo: Txt;
  bairro: string;
  condado: string | null;
  x: number;
  y: number;
  aprox: boolean;
  dica: { pt: string | null; en: string | null; es: string | null };
  verbete?: { pt?: string | null; en?: string | null } | null;
  status: string;
};
export const MAPA = dados as unknown as { atualizado: string; categorias: { id: string; nome: Txt }[]; pontos: PontoMapa[] };

const PADRAO = { cor: '#f4efe6', icone: '<circle cx="12" cy="10" r="3"/><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/>' };
/** Cor e desenho (miolo de SVG 24x24, traço) de cada categoria. */
export const VISUAL_CATEGORIA: Record<string, { cor: string; icone: string }> = {
  colecionavel: { cor: '#ffd23f', icone: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>' },
  'easter-egg': { cor: '#7dff6a', icone: '<path d="M12 3c3.5 0 6.5 5.5 6.5 10a6.5 6.5 0 0 1-13 0C5.5 8.5 8.5 3 12 3Z"/><path d="m6 12 2.5 1.5L11 12l2.5 1.5L16 12l2 1"/>' },
  segredo: { cor: '#b388ff', icone: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5M11 8v3M11 14h.01"/>' },
  veiculo: { cor: '#3fb8ff', icone: '<path d="M4 16v-3l2-5h12l2 5v3H4Z"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/><path d="M4 13h16"/>' },
  arma: { cor: '#ff5b5b', icone: '<path d="M3 9h15l2-2v5h-6l-1 2h-3l-1 5H5l1-5H3V9Z"/>' },
  atividade: { cor: '#3ce9c1', icone: '<circle cx="12" cy="12" r="8"/><path d="m10 9 5 3-5 3V9Z"/>' },
  servico: { cor: '#ff9f43', icone: '<path d="M14.5 5.5a4 4 0 0 0-5 5L4 16l4 4 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-3-3 2.5-2.5Z"/>' },
  propriedade: { cor: '#ff6ad5', icone: '<path d="M4 11 12 4l8 7v9H4v-9Z"/><path d="M10 20v-5h4v5"/>' },
  dinheiro: { cor: '#6bff9e', icone: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9v.01M18 15v.01"/>' },
  missao: { cor: '#ffb347', icone: '<path d="M5 21V4h11l-2 4 2 4H5"/>' },
  'ponto-turistico': { cor: '#5fe0ff', icone: '<path d="M4 20h16M6 20V10l6-5 6 5v10"/><path d="M10 20v-4h4v4"/>' },
};
export const visualCategoria = (id: string) => VISUAL_CATEGORIA[id] ?? PADRAO;
export const svgCategoria = (id: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${visualCategoria(id).icone}</svg>`;

/** Link da dica do ponto na língua da página (cai para a versão em português se não houver tradução). */
export const linkDicaPonto = (p: PontoMapa, lang: Lang) => {
  const s = p.dica[lang];
  if (s) return linkSlug(s, lang);
  if (p.dica.pt) return linkSlug(p.dica.pt, 'pt');
  // ponto que vem só da enciclopédia
  if (lang === 'en' && p.verbete?.en) return u(`/en/wiki/${p.verbete.en}/`);
  return p.verbete?.pt ? u(`/enciclopedia/${p.verbete.pt}/`) : null;
};
