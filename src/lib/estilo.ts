// Seção Roupas e Lojas: tipos de loja, peças, looks e endereços das 3 abas (Itens, Lojas, Mapa).
// Os dados ficam em src/data/estilo.json (lojas, peças, looks e fatos do sistema de roupa), sempre com fonte.
import dados from '../data/estilo.json';
import { u } from './util';
import type { Lang } from './i18n';

export type Txt = Record<Lang, string>;
export type Fonte = { tipo: 'youtube' | 'site' | 'oficial'; canal: string; url: string; titulo?: string; minuto?: string; data: string };
export type Status = 'confirmado' | 'em-verificacao';

export const TIPOS_LOJA = ['casual', 'esportiva', 'brecho', 'calcados', 'praia', 'social', 'luxo', 'salao', 'tatuagem', 'armas', 'outros'] as const;
export type TipoLoja = (typeof TIPOS_LOJA)[number];

export type Loja = {
  id: string;
  nome: string;
  tipo: TipoLoja;
  bairros: string[];
  condado: string | null;
  vende: Txt;
  personagem: 'ambos' | 'jason' | 'lucia' | 'desconhecido';
  exclusivo: Txt | null;
  status: Status;
  fontes: Fonte[];
  /** posição de cada endereço em pixels do mapa cortado (2609 x 3645); vazio = local em verificação */
  pos: { x: number; y: number; bairro?: string; aprox?: boolean; fonte?: Fonte }[];
};

export const TIPOS_PECA = ['macacao', 'top', 'baixo', 'calcado', 'acessorio', 'cabelo', 'maquiagem', 'unha', 'tatuagem', 'piercing', 'grillz'] as const;
export type TipoPeca = (typeof TIPOS_PECA)[number];

export type Peca = {
  id: string;
  nome: string;
  tipo: TipoPeca;
  personagem: 'jason' | 'lucia' | 'ambos';
  lojas: string[];
  preco: number | null;
  status: Status;
  fontes: Fonte[];
  foto?: { img: string; canal: string; url: string; minuto: string };
};

export type Look = {
  id: string;
  nome: Txt;
  personagem: 'jason' | 'lucia';
  pecas: { peca: Txt; loja: string | null }[];
  dica: Txt;
  status: Status;
  fontes: Fonte[];
};

export type Exclusivo = { id: string; item: Txt; como: Txt; status: Status; fontes: Fonte[] };

export type Fato = { tema: string; texto: Txt; status: Status; fontes: Fonte[] };

export const ESTILO = dados as unknown as { atualizado: string; lojas: Loja[]; pecas: Peca[]; looks: Look[]; exclusivos: Exclusivo[]; sistema: Fato[] };
export const lojaPorId = (id: string | null) => (id ? ESTILO.lojas.find((l) => l.id === id) : undefined);

export const NOME_TIPO_LOJA: Record<TipoLoja, Txt> = {
  casual: { pt: 'Casual e rua', en: 'Casual & street', es: 'Casual y calle' },
  esportiva: { pt: 'Esportiva', en: 'Sportswear', es: 'Deportiva' },
  brecho: { pt: 'Brechó', en: 'Thrift', es: 'Segunda mano' },
  calcados: { pt: 'Calçados', en: 'Footwear', es: 'Calzado' },
  praia: { pt: 'Praia', en: 'Swimwear', es: 'Playa' },
  social: { pt: 'Social', en: 'Formal', es: 'Formal' },
  luxo: { pt: 'Grife', en: 'Designer', es: 'Lujo' },
  salao: { pt: 'Salão e barbearia', en: 'Hair & beauty', es: 'Peluquería' },
  tatuagem: { pt: 'Tatuagem', en: 'Tattoos', es: 'Tatuajes' },
  armas: { pt: 'Armas e máscaras', en: 'Guns & masks', es: 'Armas y máscaras' },
  outros: { pt: 'Outras', en: 'Other', es: 'Otras' },
};

export const NOME_TIPO_PECA: Record<TipoPeca, Txt> = {
  macacao: { pt: 'Peça única', en: 'One-piece', es: 'Pieza única' },
  top: { pt: 'Parte de cima', en: 'Tops', es: 'Partes de arriba' },
  baixo: { pt: 'Parte de baixo', en: 'Bottoms', es: 'Partes de abajo' },
  calcado: { pt: 'Calçados', en: 'Footwear', es: 'Calzado' },
  acessorio: { pt: 'Acessórios', en: 'Accessories', es: 'Accesorios' },
  cabelo: { pt: 'Cabelo', en: 'Hair', es: 'Pelo' },
  maquiagem: { pt: 'Maquiagem', en: 'Makeup', es: 'Maquillaje' },
  unha: { pt: 'Unhas', en: 'Nails', es: 'Uñas' },
  tatuagem: { pt: 'Tatuagens', en: 'Tattoos', es: 'Tatuajes' },
  piercing: { pt: 'Piercings', en: 'Piercings', es: 'Piercings' },
  grillz: { pt: 'Grillz', en: 'Grillz', es: 'Grillz' },
};

export const NOME_PERSONAGEM: Record<'jason' | 'lucia' | 'ambos' | 'desconhecido', Txt> = {
  jason: { pt: 'Jason', en: 'Jason', es: 'Jason' },
  lucia: { pt: 'Lucia', en: 'Lucia', es: 'Lucia' },
  ambos: { pt: 'Jason e Lucia', en: 'Jason & Lucia', es: 'Jason y Lucia' },
  desconhecido: { pt: 'A confirmar', en: 'Unconfirmed', es: 'Por confirmar' },
};

/** Cor de cada tipo no mapa e nas etiquetas (paleta do site). */
export const COR_TIPO: Record<TipoLoja, string> = {
  casual: '#ff6a4d',
  esportiva: '#3ce9c1',
  brecho: '#ffb347',
  calcados: '#3fb8ff',
  praia: '#5fe0ff',
  social: '#c9b6ff',
  luxo: '#ffd86b',
  salao: '#ff4fa3',
  tatuagem: '#9a4dff',
  armas: '#a8a1b8',
  outros: '#f4efe6',
};

/** Desenho de cada tipo (miolo de um SVG 24x24, traço). Usado no mapa, na lista e nos filtros. */
export const ICONE_TIPO: Record<TipoLoja, string> = {
  casual: '<path d="M8 3 4 6l2 4 2-1v12h8V9l2 1 2-4-4-3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3Z"/>',
  esportiva: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2.2 3.8 4.9 3.8 8S14.5 17.8 12 20M12 4C9.5 6.2 8.2 8.9 8.2 12s1.3 5.8 3.8 8"/>',
  brecho: '<path d="M4 10 12 4l8 6M6 9v11h12V9"/><path d="M10 20v-5h4v5"/>',
  calcados: '<path d="M3 16c0-3 1-7 2-9 2 0 3 2 5 3 3 1 7 2 10 3 1 .5 1 3 0 3H3Z"/><path d="M3 19h18"/>',
  praia: '<path d="M12 3a8 8 0 0 1 8 8H4a8 8 0 0 1 8-8Z"/><path d="M12 11v10M9 21h6"/>',
  social: '<path d="m12 7-3-4H7l-3 4 4 14h8l4-14-3-4h-2l-3 4Z"/><path d="M12 7v14"/>',
  luxo: '<path d="M6 4h12l3 5-9 11L3 9l3-5Z"/><path d="M3 9h18M9 4l3 16 3-16"/>',
  salao: '<circle cx="6.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/><path d="M8.5 16 18 4M15.5 16 6 4"/>',
  tatuagem: '<path d="M15 4 20 9l-9 9H6v-5l9-9Z"/><path d="m4 20 2-2M13 6l5 5"/>',
  armas: '<path d="M4 9c3-1 5-1 8 0s5 1 8 0v4c-3 1-5 1-8 0s-5-1-8 0V9Z"/><path d="M8 13v5M16 13v5"/>',
  outros: '<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
};
export const svgIcone = (t: TipoLoja, extra = '') =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${ICONE_TIPO[t]}</svg>`;

/** Endereços das três abas. */
export const ABAS = {
  itens: { pt: '/roupas/', en: '/en/clothes/', es: '/es/ropa/' },
  lojas: { pt: '/lojas/', en: '/en/stores/', es: '/es/tiendas/' },
  mapa: { pt: '/mapa-das-lojas/', en: '/en/store-map/', es: '/es/mapa-de-tiendas/' },
} as const;
export type Aba = keyof typeof ABAS;
export const linkAba = (a: Aba, lang: Lang) => u(ABAS[a][lang]);
export const alternativasAba = (a: Aba) => ({ pt: u(ABAS[a].pt), en: u(ABAS[a].en), es: u(ABAS[a].es) });
export const linkLojaNoMapa = (id: string, lang: Lang) => `${linkAba('mapa', lang)}#${id}`;
export const ancoraLoja = (id: string, lang: Lang) => `${linkAba('lojas', lang)}#${id}`;

/** Quantas lojas e peças de cada tipo. */
export const contaPor = <T extends string>(lista: { tipo: T }[]) =>
  lista.reduce<Record<string, number>>((acc, x) => ((acc[x.tipo] = (acc[x.tipo] ?? 0) + 1), acc), {});
export const pecasDaLoja = (id: string) => ESTILO.pecas.filter((p) => p.lojas.includes(id));
