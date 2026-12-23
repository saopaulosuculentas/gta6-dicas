// Planejador de rota: ordem de visita com menos caminho em linha reta (vizinho mais próximo, depois 2-opt).
import { CHAVE_ACHADOS, juntaMarcasDoMapa } from './achados';
import { leMarcas, poeMarca, leSalvo, gravaSalvo, aoMudarFora } from './marcas';

export type Pt = { x: number; y: number };
const CHAVE = 'macetes-rota';
const W = 2609, H = 3645; // medidas do mapa: as mesmas de agente/mini_mapas.py

const d = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);
export const tamanho = (r: Pt[]) => r.reduce((s, p, i) => (i ? s + d(r[i - 1], p) : 0), 0);

/** Desvira cruzamentos. `fixo`: o primeiro da lista não sai do lugar. */
function melhora<P extends Pt>(r: P[], fixo: boolean): P[] {
  const n = r.length;
  for (let volta = 0, mexeu = true; mexeu && volta < 40; volta++) {
    mexeu = false;
    for (let i = fixo ? 1 : 0; i < n - 1; i++) {
      for (let j = i + 1; j < n; j++) {
        const antes = (i ? d(r[i - 1], r[i]) : 0) + (j < n - 1 ? d(r[j], r[j + 1]) : 0);
        const depois = (i ? d(r[i - 1], r[j]) : 0) + (j < n - 1 ? d(r[i], r[j + 1]) : 0);
        if (depois < antes - 1e-6) { for (let a = i, b = j; a < b; a++, b--) [r[a], r[b]] = [r[b], r[a]]; mexeu = true; }
      }
    }
  }
  return r;
}
function vizinho<P extends Pt>(todos: P[], comeco: P): P[] {
  const resta = new Set(todos); resta.delete(comeco);
  const r = [comeco];
  while (resta.size) {
    const u = r[r.length - 1];
    let m: P | null = null, dm = Infinity;
    for (const p of resta) { const v = d(u, p); if (v < dm) { dm = v; m = p; } }
    r.push(m!); resta.delete(m!);
  }
  return r;
}
/** Melhor ordem. Com `inicio`, a rota parte dele (e ele não entra na lista devolvida). */
export function ordena<P extends Pt>(pts: P[], inicio: Pt | null): P[] {
  if (pts.length < 2) return [...pts];
  // tenta vários começos e fica com a rota mais curta; com `inicio`, varia a primeira parada depois dele
  const passo = Math.max(1, Math.ceil(pts.length / 24));
  let bom: P[] = [], tb = Infinity;
  for (let i = 0; i < pts.length; i += passo) {
    const v = vizinho(pts, pts[i]);
    const r = inicio ? melhora<Pt>([inicio, ...v], true) : melhora<Pt>(v, false);
    const t = tamanho(r);
    if (t < tb) { tb = t; bom = (inicio ? r.slice(1) : r) as P[]; }
  }
  return bom;
}

type Lugar = Pt & { id: string; t: string; b: string; h: string; li: HTMLElement; c: HTMLInputElement };
const NS = 'http://www.w3.org/2000/svg';
const semAcento = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function iniciaRota() {
  const raiz = document.querySelector<HTMLElement>('[data-rota]');
  if (!raiz) return;
  juntaMarcasDoMapa();
  const q = <E extends Element>(s: string) => raiz.querySelector<E>(s)!;
  const txt = JSON.parse(raiz.dataset.txt!) as Record<string, string>;
  const cat = q<HTMLSelectElement>('[data-cat]'), cond = q<HTMLSelectElement>('[data-cond]'), busca = q<HTMLInputElement>('[data-busca]'), esconde = q<HTMLInputElement>('[data-esconde]'), inicio = q<HTMLSelectElement>('[data-inicio]');
  const saida = q<HTMLElement>('[data-saida]'), ol = q<HTMLElement>('[data-paradas]'), svg = q<SVGSVGElement>('[data-desenho]'), aviso = q<HTMLElement>('[data-aviso]');
  const lugares: Lugar[] = [...raiz.querySelectorAll<HTMLElement>('[data-lugar]')].map((li) => {
    const c = li.querySelector('input')!, a = li.querySelector('a')!;
    return { id: c.value, x: +li.dataset.x!, y: +li.dataset.y!, t: li.querySelector('b')!.textContent!, b: li.dataset.b!, h: a.href, li, c };
  });
  const por = new Map(lugares.map((l) => [l.id, l]));
  let rota: Lugar[] = [];

  const escolhidos = () => lugares.filter((l) => l.c.checked);
  const visiveis = () => lugares.filter((l) => !l.li.hidden);
  const conta = () => {
    const n = escolhidos().length, v = visiveis().length;
    q('[data-n]').textContent = String(n);
    q('[data-v]').textContent = String(v);
    q<HTMLButtonElement>('[data-montar]').disabled = n < 2;
    q<HTMLButtonElement>('[data-todos]').disabled = !v;
    q<HTMLButtonElement>('[data-limpar]').disabled = !n;
    q<HTMLElement>('[data-vazio]').hidden = v > 0;
  };
  const filtra = () => {
    const f = semAcento(busca.value.trim()), pegos = leMarcas(CHAVE_ACHADOS);
    for (const l of lugares) {
      const ja = pegos.has(l.id);
      l.li.classList.toggle('pego', ja);
      l.li.hidden = Boolean((cat.value && l.li.dataset.k !== cat.value) || (cond.value && l.li.dataset.c !== cond.value) || (esconde.checked && ja) || (f && !semAcento(`${l.t} ${l.b}`).includes(f)));
    }
    conta();
  };
  const salva = () => gravaSalvo(CHAVE, { ids: escolhidos().map((l) => l.id), inicio: inicio.value });

  const el = (tag: string, at: Record<string, string | number>) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(at)) e.setAttribute(k, String(v)); return e; };
  function desenha(de: Pt | null) {
    const todos: Pt[] = de ? [de, ...rota] : rota;
    const xs = todos.map((p) => p.x), ys = todos.map((p) => p.y);
    // recorte na proporção do mapa, com folga em volta e nunca perto demais
    let w = Math.min(W, Math.max(640, (Math.max(...xs) - Math.min(...xs)) * 1.25 + 120, ((Math.max(...ys) - Math.min(...ys)) * 1.25 + 120) * W / H));
    const h = w * H / W;
    const x0 = Math.min(Math.max((Math.max(...xs) + Math.min(...xs)) / 2 - w / 2, 0), W - w), y0 = Math.min(Math.max((Math.max(...ys) + Math.min(...ys)) / 2 - h / 2, 0), H - h);
    svg.setAttribute('viewBox', `${x0} ${y0} ${w} ${h}`);
    const r = w * (rota.length > 60 ? 0.015 : rota.length > 25 ? 0.02 : 0.027);
    svg.replaceChildren(el('image', { href: raiz!.dataset.fundo!, x: 0, y: 0, width: W, height: H }));
    const linha = todos.map((p) => `${p.x},${p.y}`).join(' ');
    svg.append(el('polyline', { points: linha, class: 'rota__sombra', 'stroke-width': r * 0.62 }), el('polyline', { points: linha, class: 'rota__linha', 'stroke-width': r * 0.32 }));
    if (de) svg.append(el('circle', { cx: de.x, cy: de.y, r: r * 0.8, class: 'rota__inicio', 'stroke-width': r * 0.25 }));
    const pegos = leMarcas(CHAVE_ACHADOS);
    // do último para o primeiro: os primeiros números ficam por cima
    for (let i = rota.length - 1; i >= 0; i--) {
      const p = rota[i], g = el('g', { class: pegos.has(p.id) ? 'rota__pino feito' : 'rota__pino' });
      const t = el('text', { x: p.x, y: p.y, 'font-size': r * 1.15, 'text-anchor': 'middle', 'dominant-baseline': 'central' });
      t.textContent = String(i + 1);
      g.append(el('circle', { cx: p.x, cy: p.y, r, 'stroke-width': r * 0.16 }), t);
      svg.append(g);
    }
  }
  const pontoInicial = (): Pt | null => { const o = inicio.selectedOptions[0]; return o?.dataset.x ? { x: +o.dataset.x, y: +o.dataset.y! } : null; };
  function lista() {
    const pegos = leMarcas(CHAVE_ACHADOS);
    ol.replaceChildren();
    let proxima = false;
    rota.forEach((p, i) => {
      const feito = pegos.has(p.id), li = document.createElement('li');
      li.className = feito ? 'feito' : !proxima ? 'proxima' : '';
      if (!feito) proxima = true;
      const num = document.createElement('b'); num.textContent = String(i + 1);
      const meio = document.createElement('div');
      const a = document.createElement('a'); a.href = p.h; a.textContent = p.t;
      const s = document.createElement('small'); s.textContent = p.b;
      const m = document.createElement('a'); m.href = `${raiz!.dataset.mapa}#p-${p.id}`; m.textContent = txt.verMapa; m.className = 'rota__mapa'; m.setAttribute('aria-label', `${txt.verMapa}: ${p.t} (${p.b})`);
      m.prepend(' · '); s.append(m); meio.append(a, s);
      const l = document.createElement('label'), c = document.createElement('input'); c.type = 'checkbox'; c.checked = feito; c.setAttribute('aria-label', `${txt.peguei}: ${p.t} (${p.b})`);
      c.addEventListener('change', () => { poeMarca(CHAVE_ACHADOS, p.id, c.checked); atualizaRota(); filtra(); ol.querySelectorAll<HTMLInputElement>('input')[i]?.focus(); });
      const ls = document.createElement('span'); ls.textContent = txt.peguei; l.append(c, ls);
      li.append(num, meio, l); ol.append(li);
    });
    q<HTMLElement>('[data-tirar]').hidden = !rota.some((p) => pegos.has(p.id));
  }
  function atualizaRota() { if (rota.length) { lista(); desenha(pontoInicial()); } }
  // o bairro só entra quando o nome se repete (os laboratórios têm todos o mesmo nome)
  const nome = (p: Lugar) => (p.b && lugares.some((o) => o !== p && o.t === p.t) ? `${p.t} (${p.b})` : p.t);
  // a rota fica no endereço: recarregar, voltar e copiar o link dão a mesma rota
  const hashRota = () => `#r=${rota.map((p) => p.id).join('.')}${inicio.value ? `&i=${encodeURIComponent(inicio.value)}` : ''}`;
  const guardaEndereco = () => { try { history.replaceState(history.state, '', location.pathname + location.search + (rota.length ? hashRota() : '')); } catch {} };
  const zera = () => { rota = []; saida.hidden = true; guardaEndereco(); };
  function monta(rola: boolean) {
    const pts = escolhidos();
    if (pts.length < 2) return;
    rota = ordena(pts, pontoInicial());
    saida.hidden = false;
    q('[data-titulo]').textContent = txt.titulo.replace('{n}', String(rota.length));
    q('[data-fala]').textContent = txt.fala.replace('{a}', () => nome(rota[0])).replace('{b}', () => nome(rota[rota.length - 1]));
    aviso.textContent = ''; q('[data-erro]').textContent = '';
    atualizaRota(); salva(); guardaEndereco();
    if (rola) saida.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    if (rola) q<HTMLElement>('[data-titulo]').focus({ preventScroll: true });
  }

  [cat, cond, esconde].forEach((e) => e.addEventListener('change', filtra));
  busca.addEventListener('input', filtra);
  lugares.forEach((l) => l.c.addEventListener('change', () => { conta(); salva(); }));
  inicio.addEventListener('change', () => { salva(); if (rota.length) monta(false); });
  q('[data-todos]').addEventListener('click', () => { visiveis().forEach((l) => { l.c.checked = true; }); conta(); salva(); });
  q('[data-limpar]').addEventListener('click', () => { lugares.forEach((l) => { l.c.checked = false; }); zera(); conta(); salva(); });
  raiz.querySelectorAll<HTMLButtonElement>('[data-pronta]').forEach((b) => b.addEventListener('click', () => {
    const ids = new Set(b.dataset.pronta!.split('.')), pegos = esconde.checked ? leMarcas(CHAVE_ACHADOS) : new Set<string>();
    lugares.forEach((l) => { l.c.checked = ids.has(l.id) && !pegos.has(l.id); });
    conta(); salva();
    if (escolhidos().length >= 2) monta(true); else zera();
  }));
  q('[data-montar]').addEventListener('click', () => monta(true));
  q('[data-tirar]').addEventListener('click', () => {
    const pegos = leMarcas(CHAVE_ACHADOS);
    rota.forEach((p) => { if (pegos.has(p.id)) p.c.checked = false; });
    if (escolhidos().length >= 2) { monta(false); q<HTMLElement>('[data-titulo]').focus(); } else { zera(); salva(); q<HTMLElement>('[data-inicio]').focus(); }
    conta();
  });
  q('[data-imprimir]').addEventListener('click', () => print());
  q('[data-copiar]').addEventListener('click', async () => {
    const url = location.origin + location.pathname + hashRota();
    try { await navigator.clipboard.writeText(url); aviso.textContent = txt.copiado; } catch { prompt(txt.copie, url); }
  });
  aoMudarFora([CHAVE_ACHADOS], () => { filtra(); atualizaRota(); });

  // link compartilhado vale mais que o que estava salvo; senão, volta a escolha da última visita
  const pelo = /[#&]r=([^&]+)/.exec(location.hash), ini = /&i=([^&]+)/.exec(location.hash);
  const salvo = leSalvo<{ ids?: string[]; inicio?: string }>(CHAVE, {});
  let ids: string[] = [], de = '';
  if (pelo) { ids = pelo[1].split('.'); try { de = ini ? decodeURIComponent(ini[1]) : ''; } catch {} } else { ids = Array.isArray(salvo.ids) ? salvo.ids : []; de = String(salvo.inicio ?? ''); }
  ids.forEach((i) => { const l = por.get(i); if (l) l.c.checked = true; });
  if ([...inicio.options].some((o) => o.value === de)) inicio.value = de;
  filtra();
  if (pelo) { if (escolhidos().length >= 2) monta(performance.getEntriesByType('navigation').every((n) => (n as PerformanceNavigationTiming).type === 'navigate')); else q('[data-erro]').textContent = txt.quebrado; }
  addEventListener('hashchange', () => { if (location.hash.includes('r=')) location.reload(); });
}
