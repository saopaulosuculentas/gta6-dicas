// Índice "termos da enciclopédia x dicas", montado uma vez por língua durante o build.
// Liga cada dica aos verbetes que ela cita (caixa "Termos desta dica") e cada verbete às
// dicas que o citam ("Dicas que citam X"). Conta quantas vezes o nome aparece no texto.
import { todosVerbetes, type Verbete } from './enciclopedia';
import { todasDicas, type Dica } from './util';
import type { Lang } from './i18n';

export interface Citacao<T> { item: T; vezes: number; fixa: boolean }
interface Indice {
  porDica: Map<string, Citacao<Verbete>[]>;
  porVerbete: Map<string, Citacao<Dica>[]>;
}

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const escapa = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Uma expressão por verbete com o nome, os apelidos e os termos (palavra inteira, sem maiúsculas nem acentos). */
function expressaoDe(v: Verbete): RegExp | null {
  const lista = [...new Set([v.data.nome, ...v.data.apelidos, ...v.data.termos].map((t) => norm(t).trim()))]
    // nomes curtos demais pegam palavra comum por engano
    .filter((t) => t.replace(/\s/g, '').length >= 4)
    // o mais longo primeiro: "jason duval" conta uma vez só, não como "jason" também
    .sort((a, b) => b.length - a.length);
  if (!lista.length) return null;
  return new RegExp(`(?<![a-z0-9])(?:${lista.map((t) => escapa(t).replace(/\s+/g, '\\s+')).join('|')})(?![a-z0-9])`, 'g');
}

/** Texto da dica sem endereços de links e imagens (um "/vice-city/" no link não é citação). */
function textoDe(d: Dica): string {
  const corpo = (d.body ?? '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\]\([^)]*\)/g, '] ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ');
  return norm(`${d.data.titulo}\n${d.data.resumo}\n${corpo}`);
}

const cache = new Map<Lang, Promise<Indice>>();

async function montar(lang: Lang): Promise<Indice> {
  const [verbetes, dicas] = await Promise.all([todosVerbetes(lang), todasDicas(lang)]);
  const porDica = new Map<string, Citacao<Verbete>[]>();
  const porVerbete = new Map<string, Citacao<Dica>[]>();
  if (!verbetes.length) return { porDica, porVerbete };
  const textos = dicas.map((d) => ({ d, texto: textoDe(d) }));
  for (const v of verbetes) {
    const re = expressaoDe(v);
    const fixas = new Set(v.data.dicas);
    const lista: Citacao<Dica>[] = [];
    for (const { d, texto } of textos) {
      const vezes = re ? (texto.match(re) ?? []).length : 0;
      const fixa = fixas.has(d.id);
      if (!vezes && !fixa) continue;
      lista.push({ item: d, vezes, fixa });
      const daDica = porDica.get(d.id) ?? [];
      daDica.push({ item: v, vezes, fixa });
      porDica.set(d.id, daDica);
    }
    // ligadas à mão primeiro, depois as que mais citam, depois as mais novas
    lista.sort((a, b) => Number(b.fixa) - Number(a.fixa) || b.vezes - a.vezes || b.item.data.atualizado_em.getTime() - a.item.data.atualizado_em.getTime());
    porVerbete.set(v.id, lista);
  }
  const loc = lang === 'en' ? 'en' : 'pt-BR';
  for (const lista of porDica.values()) {
    lista.sort((a, b) => Number(b.fixa) - Number(a.fixa) || b.vezes - a.vezes || a.item.data.nome.localeCompare(b.item.data.nome, loc));
  }
  return { porDica, porVerbete };
}

/** O índice da língua (montado na primeira chamada e reaproveitado pelas outras páginas). */
export function indiceTermos(lang: Lang): Promise<Indice> {
  let p = cache.get(lang);
  if (!p) { p = montar(lang); cache.set(lang, p); }
  return p;
}

/** Verbetes citados na dica, os mais citados primeiro. Em espanhol fica vazio (não há verbetes). */
export async function termosDaDica(d: Dica, lang: Lang, limite = 8): Promise<Citacao<Verbete>[]> {
  return ((await indiceTermos(lang)).porDica.get(d.id) ?? []).slice(0, limite);
}

/** Dicas que citam o verbete, as ligadas à mão e as que mais citam primeiro. */
export async function dicasQueCitam(v: Verbete, lang: Lang, limite = 8): Promise<Citacao<Dica>[]> {
  return ((await indiceTermos(lang)).porVerbete.get(v.id) ?? []).slice(0, limite);
}
