// Cruza os dados do site por região: pontos do mapa (mapa-pontos.json), lojas (estilo.json) e dicas/verbetes.
import { getCollection } from 'astro:content';
import { REGIOES, type Regiao } from '../data/regioes';
import { MAPA, type PontoMapa } from './mapaPontos';
import { ESTILO, type Loja } from './estilo';
import type { Lang } from './i18n';
import { linkSlug, u } from './util';

export { REGIOES, type Regiao };

export const ROTAS_REGIAO = { pt: '/regioes/', en: '/en/regions/', es: '/es/regiones/' } as const;
export const linkRegiao = (r: Regiao, lang: Lang) => u(`${ROTAS_REGIAO[lang]}${r.slug[lang]}/`);
export const linkHubRegioes = (lang: Lang) => u(ROTAS_REGIAO[lang]);
export const alternativasRegiao = (r: Regiao) => ({ pt: linkRegiao(r, 'pt'), en: linkRegiao(r, 'en'), es: linkRegiao(r, 'es') });

const semCounty = (c: string | null | undefined) => (c ?? '').replace(/ County$/, '');

/** Região de um bairro (pelos pontos do mapa) ou de um condado. */
const porBairroExtra = new Map<string, string>();
REGIOES.forEach((r) => r.bairrosExtra?.forEach((b) => porBairroExtra.set(b, r.id)));
const porCondado = new Map(REGIOES.filter((r) => r.condado).map((r) => [r.condado, r.id]));

export const regiaoDoPonto = (p: PontoMapa) => porBairroExtra.get(p.bairro) ?? porCondado.get(semCounty(p.condado)) ?? null;

const bairroParaRegiao = new Map<string, string>();
MAPA.pontos.forEach((p) => {
  const r = regiaoDoPonto(p);
  if (r && !bairroParaRegiao.has(p.bairro)) bairroParaRegiao.set(p.bairro, r);
});
porBairroExtra.forEach((r, b) => bairroParaRegiao.set(b, r));

export const pontosDaRegiao = (id: string) => MAPA.pontos.filter((p) => p.status === 'confirmado' && regiaoDoPonto(p) === id);

/** Pontos agrupados por bairro, do bairro mais cheio para o mais vazio. */
export const bairrosDaRegiao = (id: string) => {
  const m = new Map<string, PontoMapa[]>();
  pontosDaRegiao(id).forEach((p) => m.set(p.bairro, [...(m.get(p.bairro) ?? []), p]));
  return [...m.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
};

/** Lojas com endereço na região, com os bairros de lá. */
export const lojasDaRegiao = (id: string) => {
  const out: { loja: Loja; bairros: string[] }[] = [];
  for (const l of ESTILO.lojas) {
    if (l.status !== 'confirmado') continue;
    const bairros = l.bairros.filter((b) => (bairroParaRegiao.get(b) ?? porCondado.get(semCounty(l.condado))) === id);
    if (bairros.length) out.push({ loja: l, bairros });
  }
  return out.sort((a, b) => b.bairros.length - a.bairros.length || a.loja.nome.localeCompare(b.loja.nome));
};

type DicaLink = { titulo: string; href: string; resumo: string };

/** Dicas ligadas à região (verbete + pontos), na língua da página. Sem versão na língua, a dica fica de fora. */
export async function dicasDaRegiao(r: Regiao, lang: Lang): Promise<DicaLink[]> {
  const verbetes = await getCollection('verbetes');
  const v = verbetes.find((x) => x.id === r.verbete.pt);
  const slugs = new Set<string>([...((v?.data as { dicas?: string[] })?.dicas ?? []), ...pontosDaRegiao(r.id).map((p) => p.dica.pt).filter((s): s is string => Boolean(s))]);
  const pt = await getCollection('dicas');
  const en = lang === 'pt' ? [] : await getCollection('dicasEn');
  const es = lang === 'es' ? await getCollection('dicasEs') : [];
  const out: DicaLink[] = [];
  for (const s of slugs) {
    const base = pt.find((d) => d.id === s);
    if (!base) continue;
    const alvo =
      lang === 'pt' ? { d: base, l: 'pt' as Lang } :
      lang === 'en' ? (() => { const d = en.find((x) => (x.data as { pt?: string }).pt === s); return d ? { d, l: 'en' as Lang } : null; })() :
      (() => {
        const d = es.find((x) => (x.data as { pt?: string }).pt === s);
        if (d) return { d, l: 'es' as Lang };
        const e = en.find((x) => (x.data as { pt?: string }).pt === s);
        return e ? { d: e, l: 'en' as Lang } : null;
      })();
    if (!alvo) continue;
    out.push({ titulo: alvo.d.data.titulo, resumo: alvo.d.data.resumo, href: linkSlug(alvo.d.id, alvo.l) });
  }
  return out.sort((a, b) => a.titulo.localeCompare(b.titulo));
}

export const linkVerbeteRegiao = (r: Regiao, lang: Lang) =>
  lang === 'pt' ? u(`/enciclopedia/${r.verbete.pt}/`) : r.verbete.en && lang === 'en' ? u(`/en/wiki/${r.verbete.en}/`) : null;
