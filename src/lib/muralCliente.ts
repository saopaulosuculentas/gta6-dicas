// Mural no navegador: lê o /mural.json da língua e monta cartões a partir do <template id="modelo-post">.
import { langPagina, rota } from './conta';
import { ROTAS_CONTA } from './rotas-conta';
import { ligaBarras } from './barra';
import type { PostMural } from './muralPosts';

let mapa: Promise<Map<string, PostMural>> | null = null;
export const postsDoSite = () =>
  (mapa ??= fetch(`${document.body.dataset.base || ''}${ROTAS_CONTA.muralJson[langPagina()]}`)
    .then((r) => r.json() as Promise<PostMural[]>)
    .then((l) => new Map(l.map((p) => [p.id, p]))));

const relativo = (iso: string) => {
  const lang = langPagina();
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  const f = new Intl.RelativeTimeFormat(lang === 'pt' ? 'pt-BR' : lang, { numeric: 'auto' });
  if (s < 3600) return f.format(-Math.max(1, Math.round(s / 60)), 'minute');
  if (s < 86400) return f.format(-Math.round(s / 3600), 'hour');
  return f.format(-Math.round(s / 86400), 'day');
};

export type Repost = { id: number; usuario: string; nome: string; comentario: string | null; criado_em: string };

/** Cartão pronto (ainda sem ligar a barra: chame ligaCartoes depois de pôr na página). */
export function cartao(p: PostMural, repost?: Repost): HTMLElement {
  const molde = document.querySelector<HTMLTemplateElement>('#modelo-post')!;
  const el = molde.content.firstElementChild!.cloneNode(true) as HTMLElement;
  el.dataset.post = p.id;
  const q = <T extends HTMLElement = HTMLElement>(s: string) => el.querySelector<T>(s)!;
  q<HTMLAnchorElement>('[data-link]').href = p.u;
  q('[data-cat]').textContent = p.c;
  q('[data-titulo]').textContent = p.t;
  q('[data-resumo]').textContent = p.r;
  if (p.img) { const i = q<HTMLImageElement>('[data-img]'); i.src = p.img; i.hidden = false; }
  q('[data-barra]').dataset.barra = p.id;
  if (repost) {
    q('[data-repost]').hidden = false;
    const a = q<HTMLAnchorElement>('[data-quem]');
    a.textContent = `${repost.nome} @${repost.usuario}`;
    a.href = `${rota('perfil')}?u=${encodeURIComponent(repost.usuario)}`;
    const t = q<HTMLTimeElement>('[data-quando]');
    t.dateTime = repost.criado_em;
    t.textContent = relativo(repost.criado_em);
    if (repost.comentario) { q('[data-comentario]').textContent = repost.comentario; q('[data-comentario]').hidden = false; }
    const d = q<HTMLButtonElement>('[data-denunciar]');
    d.hidden = false;
    d.dataset.repost = String(repost.id);
  }
  return el;
}

export const ligaCartoes = (raiz: HTMLElement) =>
  ligaBarras([...raiz.querySelectorAll<HTMLElement>('[data-barra]:not([data-barra=""]):not([data-ligada])')], true);

/** Botão Denunciar dos reposts (3 denúncias escondem o repost até revisão). */
export function ligaDenuncias(raiz: HTMLElement) {
  raiz.addEventListener('click', async (ev) => {
    const b = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-denunciar]');
    if (!b || b.disabled) return;
    const { sessao, rpc, linkEntrar, erroLegivel } = await import('./conta');
    if (!(await sessao())) { location.href = linkEntrar(); return; }
    b.disabled = true;
    const lang = langPagina();
    try {
      await rpc('mural_denunciar', { p_repost: Number(b.dataset.repost) });
      b.textContent = { pt: 'Denunciado', en: 'Reported', es: 'Denunciado' }[lang];
    } catch (e) { b.disabled = false; b.title = erroLegivel(String((e as Error).message), lang); }
  });
}
