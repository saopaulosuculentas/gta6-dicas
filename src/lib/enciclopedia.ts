// Enciclopédia do GTA 6: verbetes nas duas línguas, tipos, endereços e ligação com as dicas.
import { getCollection, type CollectionEntry } from 'astro:content';
import { u, todasDicas, type Dica } from './util';
import { prefixo, type Lang } from './i18n';

export type Verbete = CollectionEntry<'verbetes'> | CollectionEntry<'verbetesEn'>;
export type Tipo = Verbete['data']['tipo'];

/** Nome de cada tipo (singular e plural) e a ordem em que aparecem na capa da enciclopédia. */
export const TIPOS: Record<Tipo, { pt: string; ptP: string; en: string; enP: string; icone: string }> = {
  personagem: { pt: 'Personagem', ptP: 'Personagens', en: 'Character', enP: 'Characters', icone: '👤' },
  lugar: { pt: 'Lugar', ptP: 'Lugares', en: 'Place', enP: 'Places', icone: '📍' },
  missao: { pt: 'Missão', ptP: 'Missões', en: 'Mission', enP: 'Missions', icone: '🎯' },
  veiculo: { pt: 'Veículo', ptP: 'Veículos', en: 'Vehicle', enP: 'Vehicles', icone: '🚗' },
  arma: { pt: 'Arma', ptP: 'Armas', en: 'Weapon', enP: 'Weapons', icone: '🔫' },
  empresa: { pt: 'Empresa e marca', ptP: 'Empresas e marcas', en: 'Company & brand', enP: 'Companies & brands', icone: '🏢' },
  app: { pt: 'App do celular', ptP: 'Apps do celular', en: 'Phone app', enP: 'Phone apps', icone: '📱' },
  atividade: { pt: 'Atividade', ptP: 'Atividades', en: 'Activity', enP: 'Activities', icone: '🎳' },
  colecionavel: { pt: 'Colecionável', ptP: 'Colecionáveis', en: 'Collectible', enP: 'Collectibles', icone: '🃏' },
  radio: { pt: 'Rádio', ptP: 'Rádios', en: 'Radio station', enP: 'Radio stations', icone: '📻' },
  animal: { pt: 'Animal', ptP: 'Animais', en: 'Animal', enP: 'Animals', icone: '🐊' },
  item: { pt: 'Item', ptP: 'Itens', en: 'Item', enP: 'Items', icone: '🎒' },
  sistema: { pt: 'Sistema do jogo', ptP: 'Sistemas do jogo', en: 'Game system', enP: 'Game systems', icone: '⚙️' },
};
export const ORDEM_TIPOS = Object.keys(TIPOS) as Tipo[];
export const nomeTipo = (t: Tipo, lang: Lang, plural = false) => (lang === 'en' ? (plural ? TIPOS[t].enP : TIPOS[t].en) : plural ? TIPOS[t].ptP : TIPOS[t].pt);

/** Pasta da enciclopédia no endereço. */
export const pastaEnc = (lang: Lang) => (lang === 'en' ? 'wiki' : 'enciclopedia');
export const linkEnc = (lang: Lang) => u(`${prefixo(lang)}/${pastaEnc(lang)}/`);

export const langVerbete = (v: Verbete): Lang => (v.collection === 'verbetesEn' ? 'en' : 'pt');
export const slugVerbete = (v: Verbete) => v.id;
export const linkVerbete = (v: Verbete) => u(`${prefixo(langVerbete(v))}/${pastaEnc(langVerbete(v))}/${v.id}/`);
export const linkVerbeteSlug = (slug: string, lang: Lang) => u(`${prefixo(lang)}/${pastaEnc(lang)}/${slug}/`);
export const temVotacao = (v: Verbete) => v.data.votacao ?? v.data.tipo === 'personagem';
/** Chave da votação: a mesma nas duas línguas (o slug em português). */
export const chaveVoto = (v: Verbete) => (langVerbete(v) === 'en' ? v.data.pt ?? v.id : v.id);

export async function todosVerbetes(lang: Lang = 'pt'): Promise<Verbete[]> {
  // a enciclopédia ainda não tem versão em espanhol
  if (lang === 'es') return [];
  const lista = (await getCollection(lang === 'en' ? 'verbetesEn' : 'verbetes')) as Verbete[];
  return lista.sort((a, b) => a.data.nome.localeCompare(b.data.nome, lang === 'en' ? 'en' : 'pt-BR'));
}

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const escapa = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Termos que ligam um verbete a uma dica: nome, apelidos e termos (só os com 4 letras ou mais). */
function termosDe(v: Verbete): RegExp[] {
  const lista = [v.data.nome, ...v.data.apelidos, ...v.data.termos].map(norm).filter((t) => t.replace(/\s/g, '').length >= 4);
  return [...new Set(lista)].map((t) => new RegExp(`(^|[^a-z0-9])${escapa(t)}([^a-z0-9]|$)`));
}

const textoDica = (d: Dica) => norm(`${d.data.titulo} ${d.data.resumo} ${d.body ?? ''}`);

/** Dicas que falam do verbete: as ligadas à mão primeiro, depois as que citam o nome no título ou no texto. */
export async function dicasDoVerbete(v: Verbete, limite = 12): Promise<Dica[]> {
  const lang = langVerbete(v);
  const dicas = await todasDicas(lang);
  const porSlug = new Map(dicas.map((d) => [d.id, d]));
  const fixas = v.data.dicas.map((s) => porSlug.get(s)).filter((d): d is Dica => Boolean(d));
  const res = termosDe(v);
  const achadas = dicas
    .filter((d) => !fixas.includes(d))
    .map((d) => {
      const titulo = norm(`${d.data.titulo} ${d.data.resumo}`);
      const corpo = textoDica(d);
      let pontos = 0;
      for (const r of res) {
        if (r.test(titulo)) pontos += 5;
        else if (r.test(corpo)) pontos += 1;
      }
      return { d, pontos };
    })
    .filter((x) => x.pontos > 0)
    .sort((a, b) => b.pontos - a.pontos || b.d.data.atualizado_em.getTime() - a.d.data.atualizado_em.getTime())
    .map((x) => x.d);
  return [...fixas, ...achadas].slice(0, limite);
}

/** Verbetes citados numa dica (para a caixa "Na enciclopédia" da dica). */
export async function verbetesDaDica(d: Dica, lang: Lang, limite = 6): Promise<Verbete[]> {
  const verbetes = await todosVerbetes(lang);
  const titulo = norm(`${d.data.titulo} ${d.data.resumo}`);
  const corpo = textoDica(d);
  return verbetes
    .map((v) => {
      if (v.data.dicas.includes(d.id)) return { v, pontos: 100 };
      let pontos = 0;
      for (const r of termosDe(v)) {
        if (r.test(titulo)) pontos += 5;
        else if (r.test(corpo)) pontos += 1;
      }
      return { v, pontos };
    })
    .filter((x) => x.pontos > 0)
    .sort((a, b) => b.pontos - a.pontos)
    .slice(0, limite)
    .map((x) => x.v);
}
