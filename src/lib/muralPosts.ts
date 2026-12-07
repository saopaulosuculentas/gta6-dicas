// Publicações do mural: as nossas dicas (e os looks da seção Roupas). Gera /mural.json, /en/feed.json e /es/muro.json,
// que o mural e o perfil usam para mostrar título e link de cada post que veio do banco (Em alta, Comunidade, reposts).
import { u, todasDicas, linkDica, slugDe, slugPt } from './util';
import { nomeCategoria, type Lang } from './i18n';
import { ESTILO, linkAba } from './estilo';

export type PostMural = { id: string; t: string; r: string; u: string; c: string; s: string; d: string; img?: string };

export async function postsMural(lang: Lang): Promise<PostMural[]> {
  const dicas = (await todasDicas(lang)).filter((d) => !d.id.startsWith('exemplos/'));
  const posts: PostMural[] = dicas.map((d) => {
    const raiz = slugPt(d);
    return {
      id: raiz ? `d:${raiz}` : `d:${lang}:${slugDe(d)}`,
      t: d.data.titulo,
      r: d.data.resumo,
      u: linkDica(d),
      c: nomeCategoria(d.data.categoria, lang),
      s: d.data.status,
      d: d.data.atualizado_em.toISOString(),
      img: d.data.imagens?.[0] ? u(`/img/${d.data.imagens[0].arquivo}`) : undefined,
    };
  });
  const quando = ESTILO.atualizado ?? new Date().toISOString();
  for (const k of ESTILO.looks) {
    posts.push({
      id: `l:${k.id}`,
      t: k.nome[lang],
      r: k.dica[lang],
      u: `${linkAba('itens', lang)}#look-${k.id}`,
      c: lang === 'en' ? 'Outfit' : 'Look',
      s: k.status,
      // data do look = a fonte mais antiga (quando o look apareceu), para não lotar o topo do Novos
      d: k.fontes.map((f) => f.data).filter(Boolean).sort()[0] ? new Date(k.fontes.map((f) => f.data).filter(Boolean).sort()[0]).toISOString() : quando,
    });
  }
  return posts;
}

export const respostaMural = async (lang: Lang) =>
  new Response(JSON.stringify(await postsMural(lang)), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
