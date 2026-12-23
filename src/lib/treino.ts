// Treino de códigos: a pessoa digita a sequência no direcional da tela, nas setas do teclado ou no controle.
// O recorde de cada código fica só neste navegador.
import { leSalvo, gravaSalvo } from './marcas';

type Codigo = { id: string; nome: string; seq: string[]; href: string };
type Dir = 'cima' | 'baixo' | 'esquerda' | 'direita';
const CHAVE = 'macetes-treino';
const TECLA: Record<string, Dir> = { ArrowUp: 'cima', ArrowDown: 'baixo', ArrowLeft: 'esquerda', ArrowRight: 'direita' };
const BOTAO: Record<number, Dir> = { 12: 'cima', 13: 'baixo', 14: 'esquerda', 15: 'direita' };
const SETA: Record<Dir, string> = { cima: 'M9 3 3.5 10h3.7v5h3.6v-5h3.7z', baixo: 'M9 15 3.5 8h3.7V3h3.6v5h3.7z', esquerda: 'M3 9l7-5.5v3.7h5v3.6h-5v3.7z', direita: 'M15 9 8 3.5v3.7H3v3.6h5v3.7z' };

export function iniciaTreino(raiz: HTMLElement) {
  const $ = <E extends HTMLElement>(s: string) => raiz.querySelector<E>(s)!;
  const codigos: Codigo[] = JSON.parse(document.getElementById('treino-dados')!.textContent!);
  const tx = JSON.parse(raiz.dataset.txt!) as Record<string, string>;
  const escolha = $<HTMLSelectElement>('[data-escolha]'), memoria = $<HTMLInputElement>('[data-memoria]');
  const trilha = $('[data-trilha]'), aviso = $('[data-aviso]'), tempo = $('[data-tempo]'), melhor = $('[data-melhor]'), guia = $<HTMLAnchorElement>('[data-guia]');
  let atual = codigos[0], passo = 0, inicio = 0, erros = 0, fim = false, acertouEm = 0;

  const seg = (ms: number) => `${(ms / 1000).toFixed(2).replace('.', tx.virgula)} s`;
  const recordes = () => leSalvo<Record<string, number>>(CHAVE, {});
  const pinta = (errou = false) => {
    trilha.innerHTML = '';
    atual.seq.forEach((d, i) => {
      const li = document.createElement('li');
      const visivel = !memoria.checked || i < passo || fim;
      li.className = `bt${i < passo ? ' feito' : i === passo && !fim ? ' vez' : ''}${errou && i === 0 ? ' errou' : ''}`;
      li.innerHTML = visivel ? `<svg viewBox="0 0 18 18" aria-hidden="true"><path d="${SETA[d as Dir]}" fill="currentColor"/></svg>` : '?';
      trilha.append(li);
    });
    trilha.setAttribute('aria-label', memoria.checked && !fim ? tx.escondida : atual.seq.map((d) => tx[d]).join(', '));
    const r = recordes()[atual.id];
    melhor.textContent = r ? seg(r) : '-';
  };
  const recomeca = () => { passo = 0; inicio = 0; erros = 0; fim = false; tempo.textContent = '-'; aviso.textContent = tx.comeca; pinta(); };
  const abre = (id: string) => {
    atual = codigos.find((c) => c.id === id) ?? codigos[0];
    escolha.value = atual.id;
    guia.href = atual.href;
    recomeca();
  };
  const aperta = (d: Dir) => {
    if (fim) {
      if (performance.now() - acertouEm < 1000) return; // toque a mais logo depois do acerto não apaga o tempo
      recomeca();
    }
    if (!inicio) inicio = performance.now();
    if (atual.seq[passo] !== d) {
      // errou: no jogo também é preciso recomeçar do primeiro botão
      erros++; passo = 0; inicio = 0;
      aviso.textContent = tx.errou;
      navigator.vibrate?.(80);
      pinta(true);
      return;
    }
    passo++;
    if (passo < atual.seq.length) { aviso.textContent = `${passo} / ${atual.seq.length}`; pinta(); return; }
    const ms = Math.round(performance.now() - inicio);
    fim = true;
    acertouEm = performance.now();
    const r = recordes(), antes = r[atual.id];
    const novo = !antes || ms < antes;
    if (novo) gravaSalvo(CHAVE, { ...r, [atual.id]: ms });
    tempo.textContent = seg(ms);
    aviso.textContent = `${tx.certo} ${novo ? tx.recorde : ''}${erros ? ` ${tx.erros} ${erros}.` : ''}`.trim();
    pinta();
  };

  raiz.querySelectorAll<HTMLButtonElement>('[data-dir]').forEach((b) => b.addEventListener('pointerdown', (e) => { if (e.button !== 0) return; e.preventDefault(); ativo = true; aperta(b.dataset.dir as Dir); }));
  // teclado: Enter e espaço no botão em foco também valem (sem repetir o toque)
  raiz.querySelectorAll<HTMLButtonElement>('[data-dir]').forEach((b) => b.addEventListener('click', (e) => { if (e.detail === 0) aperta(b.dataset.dir as Dir); }));
  // as setas só valem para o treino depois de um clique ou foco nele; fora disso, rolam a página
  let ativo = false;
  document.addEventListener('pointerdown', (e) => { ativo = raiz.contains(e.target as Node); }, true);
  document.addEventListener('keydown', (e) => {
    const d = TECLA[e.key];
    if (!d || !(ativo || raiz.contains(document.activeElement)) || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if ((e.target as HTMLElement).closest('select, input:not([type="checkbox"]), textarea')) return;
    // e só enquanto o direcional está na tela
    const r = $('[data-cruz]').getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    e.preventDefault();
    aperta(d);
  });
  escolha.addEventListener('change', () => { abre(escolha.value); });
  memoria.addEventListener('change', () => { recomeca(); });
  $('[data-sortear]').addEventListener('click', () => { const outros = codigos.filter((c) => c.id !== atual.id); abre(outros[Math.floor(Math.random() * outros.length)].id); });
  $('[data-de-novo]').addEventListener('click', recomeca);

  // controle (PS5, Xbox): como no jogo, só vale segurando L1 + R1
  const controle = $('[data-controle]');
  let ligado = false, antes: Record<number, boolean> = {};
  const olha = () => {
    const g = [...navigator.getGamepads()].find((x) => x && x.connected);
    if (!g) { ligado = false; controle.textContent = tx.semControle; return; }
    const segura = g.buttons[4]?.pressed && g.buttons[5]?.pressed;
    controle.textContent = segura ? tx.controlePronto : tx.controleSegura;
    for (const k of Object.keys(BOTAO).map(Number)) {
      const agora = Boolean(g.buttons[k]?.pressed);
      if (agora && !antes[k] && segura) aperta(BOTAO[k]);
      antes[k] = agora;
    }
    requestAnimationFrame(olha);
  };
  const liga = () => { if (!ligado && 'getGamepads' in navigator) { ligado = true; antes = {}; olha(); } };
  addEventListener('gamepadconnected', liga);

  abre(new URLSearchParams(location.search).get('c') ?? codigos[0].id);
}
