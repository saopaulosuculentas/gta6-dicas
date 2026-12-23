// Treino de códigos: a pessoa digita a sequência no direcional da tela, nas setas do teclado ou no controle.
// O recorde de cada código fica só neste navegador.
import { leSalvo, gravaSalvo } from './marcas';
import { ligaDirecional, SETA, type Dir } from './direcional';

type Codigo = { id: string; nome: string; seq: string[]; href: string };
const CHAVE = 'macetes-treino';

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

  ligaDirecional(raiz, tx, aperta);
  escolha.addEventListener('change', () => { abre(escolha.value); });
  memoria.addEventListener('change', () => { recomeca(); });
  $('[data-sortear]').addEventListener('click', () => { const outros = codigos.filter((c) => c.id !== atual.id); abre(outros[Math.floor(Math.random() * outros.length)].id); });
  $('[data-de-novo]').addEventListener('click', recomeca);

  abre(new URLSearchParams(location.search).get('c') ?? codigos[0].id);
}
