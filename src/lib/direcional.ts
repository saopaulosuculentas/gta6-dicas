// Direcional da tela (src/components/Direcional.astro): toque, setas do teclado e controle de PS5 ou Xbox.
// Quem usa passa a função que recebe cada direção.
export type Dir = 'cima' | 'baixo' | 'esquerda' | 'direita';
const TECLA: Record<string, Dir> = { ArrowUp: 'cima', ArrowDown: 'baixo', ArrowLeft: 'esquerda', ArrowRight: 'direita' };
const BOTAO: Record<number, Dir> = { 12: 'cima', 13: 'baixo', 14: 'esquerda', 15: 'direita' };
export const SETA: Record<Dir, string> = { cima: 'M9 3 3.5 10h3.7v5h3.6v-5h3.7z', baixo: 'M9 15 3.5 8h3.7V3h3.6v5h3.7z', esquerda: 'M3 9l7-5.5v3.7h5v3.6h-5v3.7z', direita: 'M15 9 8 3.5v3.7H3v3.6h5v3.7z' };

export function ligaDirecional(raiz: HTMLElement, tx: Record<string, string>, aperta: (d: Dir) => void) {
  raiz.querySelectorAll<HTMLButtonElement>('[data-dir]').forEach((b) => b.addEventListener('pointerdown', (e) => { if (e.button !== 0) return; e.preventDefault(); ativo = true; aperta(b.dataset.dir as Dir); }));
  // teclado: Enter e espaço no botão em foco também valem (sem repetir o toque)
  raiz.querySelectorAll<HTMLButtonElement>('[data-dir]').forEach((b) => b.addEventListener('click', (e) => { if (e.detail === 0) aperta(b.dataset.dir as Dir); }));
  // as setas só valem para o direcional depois de um clique ou foco nele; fora disso, rolam a página
  let ativo = false;
  document.addEventListener('pointerdown', (e) => { ativo = raiz.contains(e.target as Node); }, true);
  document.addEventListener('keydown', (e) => {
    const d = TECLA[e.key];
    if (!d || !(ativo || raiz.contains(document.activeElement)) || e.ctrlKey || e.metaKey || e.altKey) return;
    if ((e.target as HTMLElement).closest('select, input:not([type="checkbox"]), textarea')) return;
    // e só enquanto o direcional está na tela
    const r = raiz.querySelector('[data-cruz]')!.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    e.preventDefault();
    if (e.repeat) return;
    aperta(d);
  });

  // controle (PS5, Xbox): como no jogo, só vale segurando L1 + R1
  const controle = raiz.querySelector<HTMLElement>('[data-controle]')!;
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
}
