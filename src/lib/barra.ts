// Liga as barras do mural (curtir, descurtir, subir, repostar). Usado pelo BarraSocial.astro e pelo mural,
// que cria barras novas no navegador (Em alta, Comunidade) a partir do <template> da barra.
import { configuracao, talvezLogado, sessao, rpc, linkEntrar, erroLegivel } from './conta';

type Estado = { post: string; curtidas: number; descurtidas: number; subidas: number; reposts: number; minha: string | null; subi_hoje: boolean; repostei: boolean };
const estados = new Map<string, Estado>();
let logado: Promise<boolean> | null = null;
const estaLogado = () => (logado ??= talvezLogado() ? sessao().then(Boolean).catch(() => false) : Promise.resolve(false));

const pinta = (e: Estado) => {
  document.querySelectorAll<HTMLElement>(`[data-barra="${CSS.escape(e.post)}"]`).forEach((b) => {
    (['curtidas', 'descurtidas', 'subidas', 'reposts'] as const).forEach((k) => (b.querySelector<HTMLElement>(`[data-n="${k}"]`)!.textContent = String(e[k])));
    b.querySelector('[data-acao="curtir"]')!.setAttribute('aria-pressed', String(e.minha === 'curtir'));
    b.querySelector('[data-acao="descurtir"]')!.setAttribute('aria-pressed', String(e.minha === 'descurtir'));
    b.querySelector('[data-acao="subir"]')!.setAttribute('aria-pressed', String(e.subi_hoje));
    b.querySelector('[data-acao="repostar"]')!.setAttribute('aria-pressed', String(e.repostei));
    b.querySelector<HTMLElement>('[data-desfazer]')!.hidden = !e.repostei;
  });
};

async function carrega(posts: string[]) {
  const unicos = [...new Set(posts)];
  for (let i = 0; i < unicos.length; i += 60) {
    const lote = await rpc<Estado[]>('mural_estado', { p_posts: unicos.slice(i, i + 60) });
    lote.forEach((e) => {
      (['curtidas', 'descurtidas', 'subidas', 'reposts'] as const).forEach((k) => (e[k] = Number(e[k])));
      estados.set(e.post, e);
      pinta(e);
    });
  }
}

function liga(b: HTMLElement) {
  if (b.dataset.ligada) return;
  b.dataset.ligada = '1';
  b.hidden = false;
  const post = b.dataset.barra!;
  const lang = (b.dataset.lang || 'pt') as 'pt' | 'en' | 'es';
  const aviso = b.querySelector<HTMLElement>('[data-aviso]')!;
  const form = b.querySelector<HTMLFormElement>('[data-form]')!;
  const botoes = () => b.querySelectorAll<HTMLButtonElement>('button');
  const age = async (fn: () => Promise<unknown>) => {
    if (!(await estaLogado())) { location.href = linkEntrar(); return false; }
    aviso.hidden = true;
    botoes().forEach((x) => (x.disabled = true));
    try { await fn(); await carrega([post]); return true; }
    catch (err) { aviso.textContent = erroLegivel(String((err as Error)?.message ?? err), lang); aviso.hidden = false; return false; }
    finally { botoes().forEach((x) => (x.disabled = false)); }
  };
  b.querySelectorAll<HTMLButtonElement>('[data-acao]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const a = btn.dataset.acao!;
      if (a === 'repostar') {
        if (!(await estaLogado())) { location.href = linkEntrar(); return; }
        form.hidden = !form.hidden;
        if (!form.hidden) form.querySelector('textarea')!.focus();
        return;
      }
      if (a === 'subir') { age(() => rpc('mural_subir', { p_post: post })); return; }
      const tipo = estados.get(post)?.minha === a ? null : a; // clicar de novo desfaz
      age(() => rpc('mural_reagir', { p_post: post, p_tipo: tipo }));
    }),
  );
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const c = (form.querySelector('textarea')!.value || '').trim();
    if (await age(() => rpc('mural_repostar', { p_post: post, p_comentario: c || null }))) form.hidden = true;
  });
  form.querySelector<HTMLButtonElement>('[data-desfazer]')!.addEventListener('click', async () => {
    if (await age(() => rpc('mural_desfazer_repost', { p_post: post }))) form.hidden = true;
  });
}

/** Mostra e liga as barras. Na página da dica os números só são buscados quando a barra chega perto da tela;
 *  nas listas do mural e do perfil (imediato = true, até 60 cartões) já vêm junto. */
export function ligaBarras(barras: HTMLElement[], imediato = false) {
  if (!barras.length || !configuracao()) return;
  barras.forEach(liga);
  const busca = (bs: HTMLElement[]) => estaLogado().finally(() => carrega(bs.map((v) => v.dataset.barra!)).catch(() => {}));
  if (imediato || !('IntersectionObserver' in window)) { busca(barras); return; }
  const obs = new IntersectionObserver((ents) => {
    const vistos = ents.filter((x) => x.isIntersecting).map((x) => x.target as HTMLElement);
    if (!vistos.length) return;
    vistos.forEach((v) => obs.unobserve(v));
    busca(vistos);
  }, { rootMargin: '400px' });
  barras.forEach((b) => obs.observe(b));
}
