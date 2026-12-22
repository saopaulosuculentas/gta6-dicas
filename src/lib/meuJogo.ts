// Painel "Meu jogo" (src/views/MeuJogo.astro): lê o que as ferramentas salvaram neste navegador.
import { juntaMarcasDoMapa } from './achados';
import { aoMudarFora } from './marcas';

type Sugestao = { i: string; t: string; s: string; h?: string; c?: string | null; k?: string };
type Dados = { ids: Record<string, string[]>; capitulos: { n: number; q: number }[]; missoes: Sugestao[]; mapa: Sugestao[]; trofeus: Sugestao[] };

// o que entra no código de transporte: listas de ids e contagens
const LISTAS = ['macetes-missoes', 'macetes-trofeus', 'macetes-progresso', 'macetes-melhorias', 'macetes-meteoritos'] as const;
const CONTAS = ['macetes-trofeus-n'] as const;
const ID = /^[a-z0-9][a-z0-9:_-]{0,90}$/i;

const lista = (k: string): string[] => { try { const v = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []; } catch { return []; } };
const contas = (k: string): Record<string, number> => { try { const v = JSON.parse(localStorage.getItem(k) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch { return {}; } };
const grava = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

/** Código curto em texto: "M6-" + JSON em base64 (só ids das listas, nada pessoal). */
export function exporta(): string {
  const o: Record<string, unknown> = {};
  LISTAS.forEach((k) => { const v = lista(k); if (v.length) o[k] = v; });
  CONTAS.forEach((k) => { const v = contas(k); if (Object.keys(v).length) o[k] = v; });
  return 'M6-' + btoa(JSON.stringify(o));
}

/** Soma o código ao que já existe. Só aceita as chaves e o formato conhecidos. */
export function importa(txt: string): boolean {
  const m = txt.replace(/\s+/g, '').match(/^M6-([A-Za-z0-9+/=]+)$/);
  if (!m || m[1].length > 200_000) return false;
  let o: Record<string, unknown>;
  try { o = JSON.parse(atob(m[1])); } catch { return false; }
  if (!o || typeof o !== 'object' || Array.isArray(o)) return false;
  let achou = false;
  LISTAS.forEach((k) => {
    const v = o[k];
    if (!Array.isArray(v)) return;
    const ok = v.filter((x): x is string => typeof x === 'string' && ID.test(x)).slice(0, 2000);
    if (!ok.length) return;
    grava(k, [...new Set([...lista(k), ...ok])]);
    achou = true;
  });
  CONTAS.forEach((k) => {
    const v = o[k];
    if (!v || typeof v !== 'object' || Array.isArray(v)) return;
    const atual = contas(k);
    Object.entries(v as Record<string, unknown>).slice(0, 200).forEach(([id, n]) => {
      if (ID.test(id) && typeof n === 'number' && Number.isFinite(n) && n >= 0 && n < 100_000) { atual[id] = Math.max(atual[id] || 0, Math.floor(n)); achou = true; }
    });
    grava(k, atual);
  });
  return achou;
}

export function iniciaMeuJogo() {
  const raiz = document.querySelector<HTMLElement>('[data-meujogo]');
  if (!raiz) return;
  juntaMarcasDoMapa();
  const tx = JSON.parse(raiz.dataset.txt!) as Record<string, string>;
  const dados = JSON.parse(document.getElementById('meujogo-dados')!.textContent!) as Dados;
  const $ = <E extends HTMLElement>(s: string) => raiz.querySelector<E>(s)!;
  const cartoes = [...raiz.querySelectorAll<HTMLElement>('[data-cartao]')];

  const numeros = () => cartoes.map((c) => {
    const total = Number(c.dataset.total);
    const ids = dados.ids[c.dataset.cartao!];
    const v = lista(c.dataset.chave!);
    // conta só o que ainda existe no site
    const n = Math.min(total, ids ? v.filter((x) => ids.includes(x)).length : v.length);
    return { c, id: c.dataset.cartao!, nome: c.dataset.nome!, n, total, pct: n === total ? 100 : Math.floor((100 * n) / total) };
  });

  const fase = (): string => {
    const f = new Set(lista('macetes-missoes'));
    const prox = dados.missoes.findIndex((m) => !f.has(m.i));
    if (prox === -1) return tx.zerou;
    if (prox === 0 && !f.size) return '';
    let i = prox;
    for (const c of dados.capitulos) { if (i < c.q) return `${tx.capitulo} ${c.n}: ${dados.missoes[prox].t}`; i -= c.q; }
    return '';
  };

  const pinta = () => {
    const ns = numeros();
    ns.forEach(({ c, n, pct }) => {
      c.querySelector('[data-n]')!.textContent = String(n);
      c.querySelector('[data-pct]')!.textContent = `${pct}%`;
      c.querySelector<HTMLElement>('[data-barra]')!.style.width = `${pct}%`;
    });
    $('[data-fase]').textContent = fase() || (ns.some((x) => x.n) ? '' : tx.vazio);
    $('[data-fase]').hidden = !$('[data-fase]').textContent;
  };

  // sugestões: a próxima missão, um troféu e achados do mapa no condado escolhido
  const sel = $<HTMLSelectElement>('[data-condado]');
  const ul = $('[data-sugestoes]');
  const linkDe = (id: string) => raiz.querySelector<HTMLAnchorElement>(`[data-cartao="${id}"] a`)!.getAttribute('href')!;
  const sorteia = <V,>(v: V[]): V | undefined => v[Math.floor(Math.random() * v.length)];
  const cartao = (tipo: string, s: Sugestao, href: string, acao: string, chave: string) => {
    const li = document.createElement('li');
    const el = (tag: string, texto: string) => { const e = document.createElement(tag); e.textContent = texto; return e; };
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.href = href; a.textContent = acao;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'conta-link'; b.textContent = tx.feito;
    b.setAttribute('aria-label', `${tx.feito}: ${s.t}`);
    b.addEventListener('click', () => { grava(chave, [...new Set([...lista(chave), s.i])]); pinta(); sugere(); });
    p.append(a, b);
    li.append(el('em', tipo), el('strong', s.t), el('small', s.s), p);
    return li;
  };
  const sugere = () => {
    const c = sel.value;
    const doMapa = new Set(lista('macetes-progresso'));
    const doTrofeu = new Set(lista('macetes-trofeus'));
    const missoes = new Set(lista('macetes-missoes'));
    const livres = dados.mapa.filter((p) => !doMapa.has(p.i) && (!c || p.c === c));
    const itens: HTMLElement[] = [];
    if (!c) {
      // sem lugar escolhido: a história (se a pessoa a acompanha aqui) e um troféu entram na conta
      const prox = missoes.size ? dados.missoes.find((m) => !missoes.has(m.i)) : undefined;
      if (prox) itens.push(cartao(tx.missao, prox, `${linkDe('missoes')}#${prox.i}`, tx.abrir, 'macetes-missoes'));
      const t = sorteia(dados.trofeus.filter((x) => !doTrofeu.has(x.i)));
      if (t) itens.push(cartao(tx.trofeu, t, `${linkDe('trofeus')}#${t.i}`, tx.abrir, 'macetes-trofeus'));
    }
    while (itens.length < 3 && livres.length) {
      const p = livres.splice(Math.floor(Math.random() * livres.length), 1)[0];
      itens.push(cartao(p.k || '', p, p.h!, tx.verMapa, 'macetes-progresso'));
    }
    if (!itens.length) { const li = document.createElement('li'); li.textContent = tx.nada; itens.push(li); }
    ul.replaceChildren(...itens);
  };
  sel.addEventListener('change', sugere);
  $('[data-sortear]').addEventListener('click', sugere);

  // imagem para compartilhar, desenhada aqui mesmo
  const previa = $<HTMLImageElement>('[data-previa]');
  $('[data-imagem]').addEventListener('click', async () => {
    try { await Promise.all([document.fonts.load("800 100px 'Saira Extra Condensed'"), document.fonts.load("600 40px 'Figtree'")]); } catch {}
    const W = 1080, H = 1350, tela = document.createElement('canvas');
    tela.width = W; tela.height = H;
    const g = tela.getContext('2d')!;
    const T = "'Saira Extra Condensed', 'Arial Narrow', sans-serif", C = "'Figtree', system-ui, sans-serif";
    g.fillStyle = '#0d0916'; g.fillRect(0, 0, W, H);
    const luz = g.createRadialGradient(W, 0, 0, W, 0, 900);
    luz.addColorStop(0, 'rgba(255,79,163,.5)'); luz.addColorStop(1, 'rgba(255,79,163,0)');
    g.fillStyle = luz; g.fillRect(0, 0, W, H);
    const sol = g.createLinearGradient(70, 0, W - 70, 0);
    ['#ffb347', '#ff6a4d', '#ff4fa3', '#9a4dff'].forEach((c, i) => sol.addColorStop(i / 3, c));
    g.fillStyle = sol; g.fillRect(0, 0, W, 14);
    g.textBaseline = 'alphabetic';
    g.fillStyle = '#f4efe6'; g.font = `800 150px ${T}`; g.fillText(tx.meu, 70, 210);
    const f = fase();
    if (f) {
      // encolhe até caber na largura
      let px = 50; do { g.font = `600 ${px}px ${C}`; px -= 2; } while (g.measureText(f).width > W - 140 && px > 22);
      g.fillStyle = '#ffb347'; g.fillText(f, 70, 285);
    }
    const cor: Record<string, string> = { missoes: '#ff6a4d', trofeus: '#ffcf4a', mapa: '#3ce9c1', melhorias: '#3fb8ff', meteoritos: '#ff4fa3' };
    numeros().forEach((x, i) => {
      const y = 370 + i * 172;
      g.fillStyle = '#f4efe6'; g.font = `700 58px ${T}`; g.fillText(x.nome, 70, y + 50);
      g.textAlign = 'right';
      g.fillStyle = cor[x.id]; g.font = `800 92px ${T}`; g.fillText(`${x.pct}%`, W - 70, y + 58);
      const larg = g.measureText(`${x.pct}%`).width;
      g.fillStyle = '#a8a1b8'; g.font = `500 34px ${C}`; g.fillText(`${x.n} / ${x.total}`, W - 95 - larg, y + 50);
      g.textAlign = 'left';
      g.fillStyle = '#281d40'; g.beginPath(); g.roundRect(70, y + 82, W - 140, 24, 12); g.fill();
      if (x.pct) { g.fillStyle = cor[x.id]; g.beginPath(); g.roundRect(70, y + 82, Math.max(24, ((W - 140) * x.pct) / 100), 24, 12); g.fill(); }
    });
    g.fillStyle = '#f4efe6'; g.font = `700 44px ${C}`; g.fillText('macetesgta6.com.br', 70, H - 62);
    const blob = await new Promise<Blob | null>((ok) => tela.toBlob(ok, 'image/png'));
    if (!blob) return;
    if (previa.src) URL.revokeObjectURL(previa.src);
    previa.src = URL.createObjectURL(blob);
    previa.hidden = false;
    const arq = new File([blob], tx.arquivo, { type: 'image/png' });
    // no celular abre o menu de compartilhar; no computador baixa
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [arq] })) {
      try { await navigator.share({ files: [arq], text: location.origin + location.pathname }); } catch {}
      return;
    }
    const a = document.createElement('a');
    a.href = previa.src; a.download = tx.arquivo; a.click();
  });

  const aviso = $('[data-aviso]');
  const campo = $<HTMLTextAreaElement>('[data-codigo]');
  $('[data-copiar]').addEventListener('click', async () => {
    campo.value = exporta();
    try { await navigator.clipboard.writeText(campo.value); aviso.textContent = tx.copiado; } catch { campo.select(); aviso.textContent = tx.copieMao; }
  });
  $('[data-importar]').addEventListener('click', () => {
    const ok = importa(campo.value);
    aviso.textContent = ok ? tx.importado : tx.invalido;
    if (ok) { campo.value = ''; pinta(); sugere(); }
  });

  pinta();
  sugere();
  // voltou de outra ferramenta pelo botão "voltar": relê
  aoMudarFora([...LISTAS, ...CONTAS], () => { pinta(); sugere(); });
}
