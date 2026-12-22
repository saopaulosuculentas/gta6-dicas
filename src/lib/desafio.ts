// Desafio do mapa (src/views/Desafio.astro): 5 pistas por dia, iguais para todo mundo; a pessoa marca o lugar no mapa.
import L from 'leaflet';
import { leSalvo, gravaSalvo } from './marcas';

type Ponto = { i: string; t: string; r: string; b: string; c: string | null; x: number; y: number; h: string | null };
type Palpite = { i: string; p: number };
type Salvo = { dia: number; pistas: string[]; palpites: Palpite[]; seguidos: number; ultimo: number; melhor: number };

const CHAVE = 'macetes-desafio';
const RODADAS = 5;
const INICIO = Date.UTC(2026, 11, 21); // desafio nº 1 = 22/12/2026
const ZNAT = 4;

/** Embaralho fixo: a mesma data dá as mesmas pistas em qualquer aparelho e língua. */
const sorte = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); return (h ^ (h >>> 15)) >>> 0; };
export const diaDeHoje = (d = new Date()) => Math.max(1, Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - INICIO) / 864e5));
export const pistasDoDia = <T extends { i: string }>(todos: T[], dia: number | string) => [...todos].sort((a, b) => sorte(`${dia}|${a.i}`) - sorte(`${dia}|${b.i}`)).slice(0, RODADAS);
/** Até 40 px no mapa original vale tudo; depois cai com a distância. */
export const pontos = (dist: number, comDica: boolean) => Math.round((dist <= 40 ? 1000 : 1000 * Math.exp(-(dist - 40) / 380)) * (comDica ? 0.6 : 1));
const cor = (p: number) => (p >= 800 ? '🟩' : p >= 400 ? '🟨' : p >= 150 ? '🟧' : '🟥');

export function iniciaDesafio() {
  const raiz = document.querySelector<HTMLElement>('[data-desafio]');
  if (!raiz) return;
  const tx = JSON.parse(raiz.dataset.txt!) as Record<string, string>;
  const todos = JSON.parse(document.getElementById('desafio-dados')!.textContent!) as Ponto[];
  const $ = <E extends HTMLElement>(s: string) => raiz.querySelector<E>(s)!;
  const nf = new Intl.NumberFormat(document.documentElement.lang);
  const el = $('[data-mapa]');
  const DESLOC = { x: Number(el.dataset.dx), y: Number(el.dataset.dy) };

  const mapa = L.map(el, { crs: L.CRS.Simple, minZoom: 0, maxZoom: 5, zoomSnap: 0.5, attributionControl: false, zoomControl: false });
  L.control.zoom({ zoomInTitle: tx.mais, zoomOutTitle: tx.menos }).addTo(mapa);
  const p2l = (x: number, y: number) => mapa.unproject([x + DESLOC.x, y + DESLOC.y], ZNAT);
  const limites = L.latLngBounds(p2l(0, 0), p2l(Number(el.dataset.w), Number(el.dataset.h)));
  L.tileLayer(`${el.dataset.base}/{z}/{x}/{y}.webp`, { minZoom: 0, maxZoom: 5, maxNativeZoom: ZNAT, tileSize: 256, noWrap: true, bounds: L.latLngBounds(mapa.unproject([0, 0], ZNAT), mapa.unproject([4096, 4096], ZNAT)) }).addTo(mapa);
  mapa.setMaxBounds(limites.pad(0.3));
  // a ilha, sem a margem do pôster
  const ilha = L.latLngBounds(p2l(480, 180), p2l(2300, 3380));
  const enquadra = () => { mapa.invalidateSize(); mapa.fitBounds(ilha); };
  enquadra();

  const marca = (classe: string) => L.divIcon({ className: `desafio-pino ${classe}`, iconSize: [26, 26] });
  let palpite: L.Marker | null = null;
  let extras: L.Layer[] = [];

  const hoje = diaDeHoje();
  const le = (): Salvo => {
    const vazio: Salvo = { dia: hoje, pistas: [], palpites: [], seguidos: 0, ultimo: 0, melhor: 0 };
    const v = leSalvo<Record<string, unknown> | null>(CHAVE, null);
    if (!v || typeof v !== 'object') return vazio;
    const n = (k: string) => (Number.isFinite(v[k]) ? Number(v[k]) : 0);
    const s: Salvo = { dia: n('dia'), pistas: Array.isArray(v.pistas) ? v.pistas.filter((x) => typeof x === 'string') : [], palpites: Array.isArray(v.palpites) ? (v.palpites as Palpite[]).filter((p) => p && typeof p.i === 'string' && Number.isFinite(p.p)).slice(0, RODADAS) : [], seguidos: n('seguidos'), ultimo: n('ultimo'), melhor: n('melhor') };
    if (s.dia !== hoje) { s.dia = hoje; s.pistas = []; s.palpites = []; }
    return s;
  };
  let salvo = le();
  let treino = false;
  let lista: Ponto[] = [];
  let feitos: Palpite[] = [];
  let atual = 0;
  let usouDica = false;
  let respondido = false;
  const soma = () => feitos.reduce((n, p) => n + p.p, 0);
  const guarda = () => { if (!treino) gravaSalvo(CHAVE, salvo); };
  const limpa = () => { palpite?.remove(); palpite = null; extras.forEach((e) => e.remove()); extras = []; };
  const botao = $<HTMLButtonElement>('[data-confirma]');
  const dica = $<HTMLButtonElement>('[data-dica]');

  const jogando = (sim: boolean) => { raiz.querySelectorAll<HTMLElement>('[data-jogo]').forEach((e) => { e.hidden = !sim; }); $('[data-fim]').hidden = sim; };

  const placar = () => { $('[data-placar]').textContent = `${nf.format(soma())} / ${nf.format(RODADAS * 1000)}`; $('[data-rodada]').textContent = `${tx.pista} ${Math.min(atual + 1, RODADAS)}/${RODADAS}`; };

  const mostra = () => {
    limpa();
    respondido = false; usouDica = false;
    const p = lista[atual];
    $('[data-titulo]').textContent = p.t;
    $('[data-texto]').textContent = p.r;
    $('[data-retorno]').textContent = tx.toque;
    $('[data-link]').hidden = true;
    dica.hidden = !p.c; dica.disabled = false; dica.textContent = tx.dica;
    botao.textContent = tx.confirma; botao.disabled = true;
    jogando(true);
    placar();
    enquadra();
  };

  const responde = () => {
    if (!palpite) return;
    const p = lista[atual];
    const certo = p2l(p.x, p.y);
    const a = mapa.project(palpite.getLatLng(), ZNAT), b = mapa.project(certo, ZNAT);
    const n = pontos(a.distanceTo(b), usouDica);
    feitos.push({ i: p.i, p: n });
    respondido = true;
    extras = [L.marker(certo, { icon: marca('certo'), keyboard: false }).addTo(mapa), L.polyline([palpite.getLatLng(), certo], { color: '#3ce9c1', weight: 3, dashArray: '6 6' }).addTo(mapa)];
    mapa.fitBounds(L.latLngBounds([palpite.getLatLng(), certo]).pad(0.6), { maxZoom: 3 });
    $('[data-retorno]').textContent = `${cor(n)} ${nf.format(n)} ${tx.pontos}. ${tx.fica} ${[p.b, p.c].filter(Boolean).join(', ')}.`;
    const l = $<HTMLAnchorElement>('[data-link]');
    l.hidden = !p.h; if (p.h) l.href = p.h;
    dica.hidden = true;
    botao.disabled = false;
    botao.textContent = atual + 1 < RODADAS ? tx.proxima : tx.resultado;
    if (!treino) {
      salvo.palpites = feitos;
      if (feitos.length === RODADAS) {
        if (salvo.ultimo !== hoje) salvo.seguidos = salvo.ultimo === hoje - 1 ? salvo.seguidos + 1 : 1;
        salvo.ultimo = hoje;
        salvo.melhor = Math.max(salvo.melhor, soma());
      }
      guarda();
    }
    placar();
  };

  const fim = () => {
    limpa();
    jogando(false);
    $('[data-total]').textContent = `${nf.format(soma())} ${tx.de} ${nf.format(RODADAS * 1000)}`;
    $('[data-emojis]').textContent = feitos.map((p) => cor(p.p)).join('');
    $('[data-serie]').textContent = treino ? tx.eraTreino : `${tx.seguidos}: ${salvo.seguidos} · ${tx.melhor}: ${nf.format(salvo.melhor)}`;
    $('[data-partilha]').hidden = treino;
    $('[data-volta-dia]').hidden = !treino;
    $('[data-copiado]').textContent = '';
    $('[data-onde]').replaceChildren(...feitos.map((f) => {
      const p = lista.find((x) => x.i === f.i)!;
      const li = document.createElement('li');
      const nome = document.createElement(p.h ? 'a' : 'span');
      nome.textContent = p.t; if (p.h) (nome as HTMLAnchorElement).href = p.h;
      li.append(`${cor(f.p)} `, nome, `: ${nf.format(f.p)}`);
      return li;
    }));
    extras = feitos.map((f) => { const p = lista.find((x) => x.i === f.i)!; return L.marker(p2l(p.x, p.y), { icon: marca('certo'), title: p.t }).addTo(mapa); });
    enquadra();
  };

  const comeca = (modoTreino: boolean) => {
    treino = modoTreino;
    if (!treino) salvo = le();
    // as pistas do dia ficam gravadas: se o mapa ganhar um lugar novo hoje, quem já começou não troca de pista
    const guardadas = treino ? [] : salvo.pistas.map((i) => todos.find((x) => x.i === i)).filter((x): x is Ponto => Boolean(x));
    lista = guardadas.length === RODADAS ? guardadas : pistasDoDia(todos, treino ? `treino${Date.now()}` : hoje);
    if (!treino) { salvo.pistas = lista.map((x) => x.i); if (guardadas.length !== RODADAS && salvo.palpites.length) guarda(); }
    feitos = treino ? [] : salvo.palpites.filter((p) => lista.some((x) => x.i === p.i));
    atual = feitos.length;
    $('[data-numero]').textContent = treino ? tx.treino : `${tx.desafio} #${hoje}`;
    if (atual >= RODADAS) { placar(); fim(); } else {
      // quem parou no meio continua: as já respondidas ficam na frente
      lista = [...feitos.map((f) => lista.find((x) => x.i === f.i)!), ...lista.filter((x) => !feitos.some((f) => f.i === x.i))];
      mostra();
    }
  };

  const coloca = (ll: L.LatLng) => {
    if (respondido || !$('[data-fim]').hidden) return;
    if (palpite) palpite.setLatLng(ll); else palpite = L.marker(ll, { icon: marca('palpite'), keyboard: false }).addTo(mapa);
    botao.disabled = false;
    $('[data-retorno]').textContent = tx.pronto;
  };
  mapa.on('click', (e) => coloca(e.latlng));
  // teclado: setas movem o mapa, Enter marca o centro
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target === el) { e.preventDefault(); coloca(mapa.getCenter()); } });
  botao.addEventListener('click', () => { if (!respondido) responde(); else { atual++; if (atual < RODADAS) mostra(); else fim(); } });
  dica.addEventListener('click', () => { usouDica = true; dica.disabled = true; dica.textContent = lista[atual].c!; });
  $('[data-treinar]').addEventListener('click', () => comeca(true));
  $('[data-volta-dia]').addEventListener('click', () => comeca(false));
  // passou da meia-noite com a página aberta: troca para o desafio novo
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && diaDeHoje() !== hoje) location.reload(); });
  $('[data-partilha]').addEventListener('click', async () => {
    const texto = `${tx.nome} #${hoje}: ${nf.format(soma())}/${nf.format(RODADAS * 1000)}\n${feitos.map((p) => cor(p.p)).join('')}\n${location.origin}${location.pathname}`;
    if (matchMedia('(pointer: coarse)').matches && navigator.share) { try { await navigator.share({ text: texto }); } catch {} return; }
    try { await navigator.clipboard.writeText(texto); $('[data-copiado]').textContent = tx.copiado; } catch { $('[data-copiado]').textContent = texto; }
  });
  comeca(false);
}
